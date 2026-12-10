---
title: HTTPS and certificates
---

With Docker compose, Caddy serves TekStacks with HTTPS and gets its certificate one of three ways: from Let's Encrypt, from its own private certificate authority, or from a certificate you supply. A fourth choice, None (behind a proxy), leaves HTTPS to a reverse proxy you already run in front of TekStacks. This guide explains each, and how to use a certificate from a DNS challenge.

## How the stack starts

The mode follows TekStacks' address, which you give one of two ways.

- **In the browser.** Leave `TEKSTACKS_URL` unset in `.env`. The installer answers on plain HTTP on port 8080 (or `TEKSTACKS_HTTP_PORT`), and nothing answers on ports 80 or 443. The installer's address step asks for the address and the mode. When you save it, TekStacks restarts its web server on that address with HTTPS on ports 80 and 443, port 8080 stops answering, and your browser is sent to the new address. With None (behind a proxy), port 8080 keeps answering on plain HTTP instead, since it is the port the proxy forwards to. If it asks for your install token again, paste the same one.
- **Before the first start.** Set `TEKSTACKS_URL` in `.env` to the address, with `https://` and the name. TekStacks answers on it with HTTPS from the first request, the installer skips the address step, and the log prints the new address with the install token. The mode is chosen from the name: Let's Encrypt for a public name, the private certificate authority for an IP address or a `.lan`, `.local` or `.test` name. To run behind a proxy, leave `TEKSTACKS_URL` unset and choose **None (behind a proxy)** in the installer. `TEKSTACKS_URL` is read until an address is saved; after that, changing it changes nothing. For example:

  ```ini
  TEKSTACKS_URL=https://assets.example.com
  ```

Ports 80 and 443 must be free on the server. When either is in use, set `TEKSTACKS_HOST_HTTPS_PORT` or `TEKSTACKS_HOST_HTTP_PORT` in `.env` to another port before you save the address. The address then carries the HTTPS port, such as `https://assets.home.lan:8443`, and every link TekStacks builds uses it. To change the HTTPS port after the address is saved, change `APP_URL` in the data root's `config/.env` to match, then run `docker compose up -d`.

## Let's Encrypt

For a public name, such as `assets.example.com`. Caddy gets a certificate every browser trusts and renews it on its own. It needs:

- The name's DNS record pointing at this server.
- Ports 80 and 443 reachable from the internet, so Let's Encrypt can check that the server answers for the name. If `TEKSTACKS_HOST_HTTP_PORT` or `TEKSTACKS_HOST_HTTPS_PORT` is changed, forward the internet's port 80 or 443 to it on your router or firewall.

Getting the first certificate takes a few seconds to a minute. If the address does not open right away, wait and reload it. Caddy keeps its certificates in the data root's `caddy/` folder, so a restart does not ask for a new one.

## A private certificate authority

For an IP address or a name on your own network, such as `assets.home.lan`, `tekstacks.local` or `tekstacks.test`, which no public certificate authority issues for. Caddy creates its own certificate authority the first time it starts and signs a certificate for your address with it. Nothing needs to reach the internet.

### Trust the internal certificate

Browsers warn about the certificate until the computer opening TekStacks trusts Caddy's root certificate. It is in the data root at:

```
caddy/data/caddy/pki/authorities/local/root.crt
```

Copy it to each computer and add it to the trusted root certificates:

- **Windows:** open the file, choose **Install Certificate**, then **Local Machine** and the **Trusted Root Certification Authorities** store.
- **macOS:** open the file in Keychain Access, add it to the **System** keychain, then open it and set **When using this certificate** to **Always Trust**.
- **Linux:** copy it into `/usr/local/share/ca-certificates/` with a `.crt` name, then run `sudo update-ca-certificates`. Firefox keeps its own list: add it under **Settings**, **Privacy & Security**, **View Certificates**, **Authorities**.

Your company can also push it to every computer with group policy or device management. The root certificate stays the same for as long as the data root is kept.

## Your own certificate

For a certificate from your company's own certificate authority, or one you get some other way. Put the certificate, with its chain after it, at `caddy/certificate.pem` and its private key at `caddy/key.pem` in the data root, both in PEM format, before you save the address with **Your own certificate**. Make them readable by `PUID` and `PGID`.

Until both files are there, the installer stays on plain HTTP on port 8080, and the app's log (`docker compose logs app`) names the file that is missing. Add it, then run `docker compose restart app`.

Caddy reads the files when it starts. When you renew the certificate, replace both files, then run `docker compose restart app`.

### From a .pfx file

A certificate exported from Active Directory Certificate Services or a public provider often comes as one `.pfx` file, holding the certificate, its chain and its encrypted private key. Split it into the two files with `openssl`, which asks each time for the password the file was exported with. Here the file is `tekstacks.pfx`:

```sh
openssl pkcs12 -in tekstacks.pfx -nokeys -out certificate.pem
(umask 077; openssl pkcs12 -in tekstacks.pfx -nocerts -nodes -out key.pem)
```

The first writes the certificate with its chain, the second the private key, unencrypted, since nothing is there to type a passphrase when Caddy starts. `umask 077` keeps the key readable by you alone from the moment it is written. When `openssl` answers with `unsupported` and `RC2-40-CBC`, the file uses an older encryption: add `-legacy` to both commands.

Copy both into the data root's `caddy/` folder, give them to `PUID` and `PGID` (1000 unless you changed them), make the key readable by its owner only, and remove your own copy of the key:

```sh
sudo cp certificate.pem key.pem /srv/tekstacks/caddy/
sudo chown 1000:1000 /srv/tekstacks/caddy/certificate.pem /srv/tekstacks/caddy/key.pem
sudo chmod 600 /srv/tekstacks/caddy/key.pem
rm key.pem
```

Keep the `.pfx` somewhere safe, or delete it once TekStacks serves the certificate.

## None (behind a proxy)

For when a reverse proxy or load balancer you already run, such as Apache or NGINX, handles HTTPS in front of TekStacks. The proxy in front must handle HTTPS: TekStacks serves plain HTTP and never redirects to HTTPS itself.

- **The address** is the one people open on the proxy, such as `https://assets.example.com`. Its port is the proxy's, so `TEKSTACKS_HOST_HTTPS_PORT` does not apply to it: when you have moved `TEKSTACKS_HOST_HTTPS_PORT` off 443, choosing **None (behind a proxy)** takes that port off the address the installer suggests, and saving drops it from the address.
- **The port to proxy to** is the installer's: TekStacks keeps answering on plain HTTP on port 8080, or `TEKSTACKS_HTTP_PORT`, after the address is saved. Nothing answers on ports 80 and 443, but compose still publishes them, from `compose.https.yaml`. When the proxy uses ports 80 and 443 on the same server, remove `compose.https.yaml` from `COMPOSE_FILE` in `.env`, leaving `COMPOSE_FILE=compose.yaml`, then run `docker compose up -d`. Do it before the first start when the proxy already holds them, or the stack fails to start with `port is already allocated`.
- **Keep that port away from everyone but the proxy.** Anyone who reaches it directly skips the proxy. When the proxy runs on the same server, publish it on the loopback with `TEKSTACKS_HTTP_PORT=127.0.0.1:8080` in `.env`. When the proxy runs on another machine, firewall the port so only the proxy reaches it.
- **The forwarded headers.** TekStacks builds its links and secure cookies from the proxy's `X-Forwarded-Proto`, `X-Forwarded-Host` and `X-Forwarded-For`. The proxy must send `X-Forwarded-Proto: https`, and set `X-Forwarded-Host` itself rather than pass on a visitor's.
- **Which addresses may send them.** Set `TEKSTACKS_TRUSTED_PROXIES` in `.env` to the address the proxy reaches the container from, or a CIDR range, comma separated for more than one, such as `TEKSTACKS_TRUSTED_PROXIES=172.18.0.1`. A proxy on the same server reaches it from the Docker network's gateway, which `docker network inspect tekstacks_default` shows. Unset, TekStacks believes them from any loopback or private network address (`127.0.0.1`, `::1`, `10.0.0.0/8`, `172.16.0.0/12`, `192.168.0.0/16` and `fc00::/7`), so anything else on your network that reaches the port could pose as the proxy. Run `docker compose up -d` after changing it.

You can open the installer through the proxy from its first page. Until the address is saved, TekStacks believes the proxy's `X-Forwarded-Proto` and `X-Forwarded-For` from the same addresses, but not its `X-Forwarded-Host`, so the proxy must pass the visitor's `Host` on, as both examples below do. Save the proxy's address with **None (behind a proxy)**. You can also open the installer on the server's port, as [Docker compose](docker-compose.md) says; your browser is then sent to the proxy's address. An [unattended install](unattended-install.md) chooses it with `--tls=proxy`.

### Apache

Needs `mod_ssl`, `mod_headers`, `mod_proxy`, `mod_proxy_http` and `mod_proxy_wstunnel` (for live updates), on Apache 2.4.47 or later:

```apache
<VirtualHost *:443>
    ServerName assets.example.com
    SSLEngine on
    SSLCertificateFile /etc/ssl/certs/assets.example.com.pem
    SSLCertificateKeyFile /etc/ssl/private/assets.example.com.key

    ProxyPreserveHost On
    RequestHeader unset X-Forwarded-Host early
    RequestHeader set X-Forwarded-Proto https
    ProxyPass / http://127.0.0.1:8080/ upgrade=websocket
    ProxyPassReverse / http://127.0.0.1:8080/
    ProxyTimeout 3600
</VirtualHost>
```

Apache adds `X-Forwarded-Host` and `X-Forwarded-For` on its own. The `unset` line drops any `X-Forwarded-Host` a visitor sends first, so the only one TekStacks sees is Apache's.

`ProxyTimeout` lets a restore or an import run for up to an hour: they finish inside one request after the upload, and Apache gives up on a request after 60 seconds by default, with a 504. Apache accepts uploads up to 1 GB unless `LimitRequestBody` is set lower; keep it at `110M` or more, the largest request TekStacks accepts.

### NGINX

With the certificate in a `.pfx` file, first split it into the two files the example below names. Each command asks for the password the file was exported with:

```sh
sudo openssl pkcs12 -in assets.example.com.pfx -nokeys -out /etc/ssl/certs/assets.example.com.pem
sudo openssl pkcs12 -in assets.example.com.pfx -nocerts -nodes -out /etc/ssl/private/assets.example.com.key
sudo chmod 600 /etc/ssl/private/assets.example.com.key
```

The first writes the certificate with its chain; the second writes the private key unencrypted, so NGINX can start without a passphrase, and `chmod 600` leaves it readable by root alone, which is how NGINX reads it. Add `-legacy` to both when `openssl` answers with `unsupported` ([From a .pfx file](#from-a-pfx-file)). Once the server block below is in place, run `sudo nginx -t`, then `sudo systemctl reload nginx`.

```nginx
map $http_upgrade $connection_upgrade {
    default upgrade;
    ''      close;
}

server {
    listen 443 ssl;
    server_name assets.example.com;
    ssl_certificate /etc/ssl/certs/assets.example.com.pem;
    ssl_certificate_key /etc/ssl/private/assets.example.com.key;

    client_max_body_size 110m;

    location / {
        proxy_pass http://127.0.0.1:8080;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection $connection_upgrade;
        proxy_set_header Host $host;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto https;
        proxy_set_header X-Forwarded-Host $host;
        proxy_read_timeout 3600s;
        proxy_send_timeout 3600s;
    }
}
```

`client_max_body_size` lets uploads through up to 110 MB, the largest request TekStacks accepts: NGINX refuses anything over 1 MB by default with a 413, which stops restores, imports and attachments. `proxy_read_timeout` and `proxy_send_timeout` let a restore or an import run for up to an hour: they finish inside one request after the upload, and NGINX gives up on a request after 60 seconds by default, with a 504.

Change `8080` in either when you set `TEKSTACKS_HTTP_PORT`.

## A DNS challenge certificate

A DNS challenge proves you own a name by adding a DNS record instead of answering on port 80, so it works for a name that is not reachable from the internet, or for a wildcard certificate. The image's Caddy does not include DNS provider plugins, so get the certificate with an ACME client that supports your DNS provider, such as certbot with its DNS plugin, acme.sh or lego, then use it as [your own certificate](#your-own-certificate):

1. Get a certificate for TekStacks' name from Let's Encrypt with the DNS challenge, following your ACME client's guide for your DNS provider.
2. Copy the full chain to `caddy/certificate.pem` and the private key to `caddy/key.pem` in the data root.
3. In the installer's address step, choose **Your own certificate**.
4. Have the client's renewal hook copy the renewed files over the same two and run `docker compose restart app`.
