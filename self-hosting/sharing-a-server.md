---
title: Sharing a server with other sites
---

The [Docker compose](docker-compose.md) stack assumes TekStacks has the server to itself: it publishes ports 80 and 443 on every address the server has, from `compose.https.yaml`, and port 8080 for the installer. Another Docker site on the same server does the same, so whichever starts second fails with `port is already allocated`. There are two ways out:

- [NGINX in front of every site](#nginx-in-front-of-every-site): NGINX on the server takes ports 80 and 443 and sends each name to its site, and every site, TekStacks included, listens only on the server's loopback. Choose it when the server runs several sites, or to keep every certificate in one place. It takes the least time with a certificate file in hand.
- [A private IP address per site](#a-private-ip-address-per-site): the server gets a second address, and TekStacks takes ports 80 and 443 on that address only. Choose it to run without a proxy.

The examples use a server at `192.168.8.180` and the name `ems.example.com` for TekStacks.

## Get a certificate

Both ways serve TekStacks with a certificate you supply, from your company's own certificate authority, such as Active Directory Certificate Services, or from a public provider. Either way you end up with two files in PEM format:

- `certificate.pem`: the certificate first, then the intermediate certificate that issued it.
- `key.pem`: the certificate's private key, unencrypted, since nothing is there to type a passphrase when NGINX or TekStacks starts.

From a public provider, download the certificate with its full chain in PEM format, and the key you made for it. A certificate that comes as one `.pfx` file splits into the two with `openssl`, as [From a .pfx file](https.md#from-a-pfx-file) shows.

### From Active Directory Certificate Services

On the TekStacks server, make the key and a certificate request for the name. `-nodes` leaves the key unencrypted:

```sh
openssl req -new -newkey rsa:2048 -nodes -keyout key.pem -out ems.csr \
  -subj "/CN=ems.example.com" -addext "subjectAltName=DNS:ems.example.com"
```

Copy `ems.csr` to a domain joined Windows computer and submit it as someone allowed to enroll in your Web Server template. It asks which certificate authority to use, then saves the certificate:

```bat
certreq -submit -attrib "CertificateTemplate:WebServer" ems.csr ems.cer
```

Export the issuing certificate authority's own certificate as `issuing-ca.cer`, choosing **Base-64 encoded X.509** in the export wizard. Copy both files back to the server and join them, the certificate first:

```sh
cat ems.cer issuing-ca.cer > certificate.pem
```

When your root certificate authority issues certificates itself, with no intermediate, `ems.cer` alone is `certificate.pem`.

Computers joined to your domain trust your certificate authority's root already: Active Directory hands it to them through Group Policy. Phones, Macs, Linux machines and other devices do not, and warn about the certificate until you add the root to them, as [Trust the internal certificate](https.md#trust-the-internal-certificate) shows.

## NGINX in front of every site

NGINX, from Ubuntu's own packages, answers on ports 80 and 443 for every name, holds each name's certificate, and forwards each request to its site on a loopback port. TekStacks runs in None (behind a proxy) mode, so it serves plain HTTP to NGINX and leaves HTTPS to it. You need a certificate file and its key for each name: see [Get a certificate](#get-a-certificate).

### 1. Move the other site to a loopback port

NGINX needs ports 80 and 443, so the other site gives them up first. In the other site's compose file, publish its web port on the loopback only, on a port of its own, such as `8081`. Here its web service is named `web`:

```yaml
services:
  web:
    ports:
      - 127.0.0.1:8081:80
```

Then run `docker compose up -d` in its folder. If the other site serves HTTPS itself, turn that off and have it serve plain HTTP: NGINX handles HTTPS for it now.

### 2. Install NGINX

```sh
sudo apt install nginx
```

Ubuntu starts NGINX at once on port 80 and starts it again at every boot, which is why the other site moves first.

### 3. Settings for TekStacks

Set these in TekStacks' `.env`, beside `compose.yaml`, before the first start, changing the `COMPOSE_FILE` line the template already has:

```ini
COMPOSE_FILE=compose.yaml
TEKSTACKS_HTTP_PORT=127.0.0.1:8080
```

The first line leaves `compose.https.yaml` out, so TekStacks publishes nothing on ports 80 and 443, which NGINX holds; in this mode TekStacks would not answer on them anyway. The second publishes the port NGINX forwards to on the loopback only, so nothing on your network can reach TekStacks without going through NGINX. Then start the stack with `docker compose up -d`.

### 4. A server block per site

Copy the certificate and key for `ems.example.com` into place:

```sh
sudo cp certificate.pem /etc/ssl/certs/ems.example.com.pem
sudo cp key.pem /etc/ssl/private/ems.example.com.key
sudo chmod 600 /etc/ssl/private/ems.example.com.key
```

Then delete the copies of `key.pem` and `ems.csr` in your working folder, so the only copy of the key is the one NGINX reads.

Put the HTTPS guide's [NGINX block](https.md#nginx) in `/etc/nginx/sites-available/ems.example.com`, with `ems.example.com` as its `server_name` and those two files as its `ssl_certificate` and `ssl_certificate_key`. It forwards to `127.0.0.1:8080` with the headers TekStacks needs, websockets on `/app/` (live updates) included. Keep its `map` block in this one file: NGINX refuses to start when two files define the same `map` variable.

Give the other site a file of its own with the same shape: its name, its certificate and key, and `proxy_pass http://127.0.0.1:8081;`.

One more file, `/etc/nginx/sites-available/redirect`, sends plain HTTP on port 80 to HTTPS for every name:

```nginx
server {
    listen 80;
    server_name ems.example.com wiki.example.com;
    return 301 https://$host$request_uri;
}
```

Turn the three files on, and Ubuntu's welcome page off, check them and load them:

```sh
sudo rm /etc/nginx/sites-enabled/default
sudo ln -s /etc/nginx/sites-available/ems.example.com /etc/nginx/sites-available/wiki.example.com /etc/nginx/sites-available/redirect /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl reload nginx
```

### 5. Trust NGINX's forwarded headers

NGINX reaches TekStacks from the Docker network's gateway, which `docker network inspect tekstacks_default` shows as `Gateway`, such as `172.18.0.1`. Set `TEKSTACKS_TRUSTED_PROXIES` to it in `.env`, then run `docker compose up -d`:

```ini
TEKSTACKS_TRUSTED_PROXIES=172.18.0.1
```

Only that address may then tell TekStacks the visitor's address and that the visit used HTTPS. [HTTPS and certificates](https.md#none-behind-a-proxy) explains the headers.

### 6. Install through NGINX

Find the install token with `docker compose logs app`, then open `https://ems.example.com` rather than the address the log names. Paste the token, and in the address step choose **None (behind a proxy)** with `https://ems.example.com` as the address.

### Renewing the certificate

Replace the two files in `/etc/ssl/`, then run `sudo systemctl reload nginx`. TekStacks needs no restart.

## A private IP address per site

The server gets a second address on the same network, and each site publishes its ports on its own address only. No proxy sits in front: TekStacks' web server handles HTTPS itself, as on a server of its own. Here the server keeps `192.168.8.180` for the other site, and TekStacks gets `192.168.8.181`.

### 1. Add the address

Ubuntu sets its addresses with netplan. Open the file in `/etc/netplan/` that sets the server's address, such as `50-cloud-init.yaml`, and add the second address under the first:

```yaml
network:
  version: 2
  ethernets:
    ens18:
      addresses:
        - 192.168.8.180/24
        - 192.168.8.181/24
```

Keep the rest of the file as it is: your interface's name, routes and nameservers. Then apply it:

```sh
sudo netplan apply
```

On a server you reach over SSH, `sudo netplan try` applies it and rolls it back after two minutes unless you confirm, in case the change cuts you off. Check that the interface has both addresses:

```sh
ip addr show ens18
```

Point `ems.example.com` at `192.168.8.181` in your DNS, such as an A record in Active Directory's DNS.

### 2. Move the other site to its own address

A site that publishes ports 80 and 443 on every address holds them on `192.168.8.181` too, so the other site must bind to its own address too, before TekStacks takes its own. In its compose file, with its web service named `web`:

```yaml
services:
  web:
    ports:
      - 192.168.8.180:80:80
      - 192.168.8.180:443:443
```

Then run `docker compose up -d` in its folder.

### 3. Publish TekStacks on its address

Create `compose.override.yaml` beside `compose.yaml` in the TekStacks folder:

```yaml
services:
  app:
    ports: !override
      - 192.168.8.181:8080:8080
      - 192.168.8.181:80:80
      - 192.168.8.181:443:443
      - 192.168.8.181:443:443/udp
```

`!override` replaces the app's ports in `compose.yaml` and `compose.https.yaml` instead of adding to them, and needs Docker Compose 2.24.4 or newer (`docker compose version` shows yours). With `COMPOSE_FILE` set, Compose reads only the files it lists, so add the override file to the `COMPOSE_FILE` line in `.env`:

```ini
COMPOSE_FILE=compose.yaml:compose.https.yaml:compose.override.yaml
```

Leave `TEKSTACKS_HTTP_PORT`, `TEKSTACKS_HOST_HTTP_PORT` and `TEKSTACKS_HOST_HTTPS_PORT` unset in `.env`: the override file sets the ports now. Then start, or restart, the stack:

```sh
docker compose up -d
```

Check that TekStacks listens on its own address only:

```sh
sudo ss -tulnp | grep -E ':(80|443|8080) '
```

Ports 80, 443 (TCP and UDP) and 8080 show on `192.168.8.181`, not on `0.0.0.0` or `*`.

The override file is yours, not part of TekStacks, so it survives updates: a new release's `compose.yaml` replaces only that file, and every `docker compose` command run in the TekStacks folder reads the files `COMPOSE_FILE` lists. From another folder, change to the TekStacks folder first.

### 4. HTTPS for an internal name

Let's Encrypt cannot reach an address on your private network to check it, so use [your own certificate](#get-a-certificate). Leave `TEKSTACKS_URL` unset in `.env`: set to a public style name such as `ems.example.com`, it would make TekStacks ask Let's Encrypt.

Put the certificate at `caddy/certificate.pem` and its key at `caddy/key.pem` in the data root (`data/` in the TekStacks folder unless you set `TEKSTACKS_DATA`), readable by `PUID` and `PGID`:

```sh
cp certificate.pem data/caddy/certificate.pem
cp key.pem data/caddy/key.pem
```

Find the install token with `docker compose logs app` and open the installer at `http://192.168.8.181:8080`. In the address step, enter `https://ems.example.com` and choose **Your own certificate**. TekStacks restarts its web server with HTTPS on `192.168.8.181`.

To renew, replace both files, then run `docker compose restart app`. [HTTPS and certificates](https.md#your-own-certificate) has the details.

## After a reboot

TekStacks starts again on its own when the server reboots: every service that keeps running has `restart: unless-stopped` in `compose.yaml`, and Docker starts at boot. `systemctl is-enabled docker` prints `enabled` when it does; if not, run `sudo systemctl enable docker`. NGINX from Ubuntu's packages and the address netplan adds come back at boot too.

A stack you stopped stays stopped: run `docker compose stop` before a reboot to keep TekStacks down after it, and `docker compose start` to bring it back.
