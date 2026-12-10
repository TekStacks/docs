---
title: Sign in
---

With no package installed, people sign in to TekStacks with a password, a passkey and an authenticator app. A package
adds other ways in, other things a sign in can finish, and other ways to tell which company a host belongs to.

## Sign in providers

### `SignInProviders`

The sign in providers packages add, such as a company's own OIDC provider. The core asks the registry, never a
provider by name, whether a company offers one or has one as its only way in.

```php
$this->app->make(\App\Auth\SignIn\SignInProviders::class)->register(new WidgetSignIn);
```

- **`register(SignInProvider $provider)`**

  Adds a provider. A key that is not lowercase letters, digits and dashes, or that is one of the core's own methods
  (`password`, `passkey`, `signup`, `recovery`, `demo`), is refused with an `InvalidArgumentException`. A key another
  provider holds throws `DuplicateModule`.

- **`find(string $key)`**

  The provider registered under a key, or null.

- **`all()`**

  Every provider, in the order they registered.

- **`offeredTo(Tenant $tenant)`**

  The providers a company offers.

- **`onlyWayIn(?Tenant $tenant)`**

  The provider that is a company's only way in, or null when passwords and passkeys are open.

The provider runs its own sign in. When it has found the person, it issues a ticket for them and sends them to the
company's host, which signs them in once:

```php
use App\Auth\LoginTicket;
use App\Auth\SignIn\SignInMethod;

$ticket = app(LoginTicket::class)->issue($user, SignInMethod::provider('widgets'));

return redirect()->away('https://'.$host.'/login/ticket?ticket='.$ticket);
```

`SignInMethod::provider($key)` is the method the activity log, sessions and the ticket record for the sign in. A
ticket works once, within a minute, for that person only.

### `SignInProvider`

The interface a sign in provider implements.

| Method | Returns |
| --- | --- |
| `key()` | Lowercase letters, digits and dashes, such as `oidc`. It is the sign in method stored in the activity log and login tickets, so never change it once released. |
| `label()` | The name a person sees, such as `Okta`: "This company signs in with Okta." |
| `offeredTo(Tenant $tenant)` | Whether the company offers it, so its button shows on the sign in page. |
| `onlyWayIn(Tenant $tenant)` | Whether it is the company's only way in. Only an offered provider can be. As the only way in it closes password sign in, password resets, invitation passwords and passkey sign in. |
| `button()` | The button that starts its sign in, for the company's sign in page, as `Htmlable`. |
| `signInRoute()` | The named route its sign in starts at, where an invitation goes when it is the only way in. |
| `subtitle()` | Shown under the sign in page's title when it is the only way in, such as `With your work account.` |
| `inviteLine(Tenant $tenant, User $invited)` | The line an invitation email adds when it is the company's only way in, or null. |
| `recoveryRoute()` | The named route of its Trouble signing in? page, shown when it is the only way in, or null. |
| `countsAsStepUp()` | Whether signing in with it counts as the "confirm it is you" check for the Vault and API tokens, for a person with no password or passkey to confirm with. |

Signing in with a provider needs no second step from TekStacks: the provider did its own.

### `LinksAccounts`

An interface a provider that links people's accounts also implements. While such a provider is a company's only way
in, the company keeps at least one active Admin linked to it: it cannot be turned on without one, and the last one
cannot be turned off or given another role.

| Method | Returns |
| --- | --- |
| `isLinked(User $user)` | Whether the person is linked to an account at the provider that it would sign in today. |

## Finishing something after a central sign in

### `SignInContinuations`

What a sign in on the shared sign in page can be for besides signing in, such as approving a connection started
outside the company's host.

```php
$this->app->make(\App\Auth\SignInContinuations::class)->add(new ApproveWidgetDevice);
```

| Call | What it does |
| --- | --- |
| `add(SignInContinuation $continuation)` | Adds a continuation, under its query parameter. |
| `get(string $parameter)` | The continuation for a query parameter, or null. |
| `all()` | Every continuation. |

### `SignInContinuation`

| Method | Returns |
| --- | --- |
| `parameter()` | The sign in page's query parameter that carries the value, such as `device`. |
| `purpose(string $value)` | What signing in will do, completing "Sign in to ...", or null when the value names nothing still waiting. |
| `path(string $value)` | The path on the company's host that signing in leads to. |

## Verified email claims from an OIDC provider

### `VerifiedEmailClaims`

Signing in with an OIDC provider matches or creates a person by email only when the ID token says the email is
verified. The standard claim is `email_verified`. A package that knows a provider which confirms the email under
another claim adds it for that provider's issuer.

```php
$this->app->make(\App\Auth\Oidc\VerifiedEmailClaims::class)->add('https://id.widget.example/', 'widget_email_checked');
```

| Call | What it does |
| --- | --- |
| `add(string $issuerPrefix, string $claim)` | Counts the claim beside `email_verified` for every issuer whose URL starts with the prefix. End the prefix with a slash, so a lookalike host cannot match it. |
| `for(string $issuer)` | The claims that count for an issuer, `email_verified` first. |

The email counts as verified when at least one of the claims is in the token and every one that is there is exactly
`true`. For a Microsoft Entra ID issuer (`https://login.microsoftonline.com/`), the claims already include `xms_edov`,
and the email also counts when the token's `email` is one of the addresses in `verified_primary_email` and none of the
claims that are there is anything but `true`.

## Which company a host belongs to

### `TenantResolverChain`

How a request's host is matched to a company. A self-hosted install serves one company on the host in `APP_URL`. A
package that serves companies on other hosts adds its own step; the first step that names a company wins.

```php
$chain = $this->app->make(\App\Tenancy\TenantResolverChain::class);

$chain->append(new WidgetHostResolver);
$this->app->bind(\App\Tenancy\TenantResolver::class, \App\Tenancy\TenantResolverChain::class);
```

| Call | What it does |
| --- | --- |
| `prepend(TenantResolver $step)` | Asks this step before every other. |
| `append(TenantResolver $step)` | Asks this step after every other. |

The core asks `TenantResolver` and nothing else. It is bound to the single company resolver until a package binds it
to the chain, as above.

### `TenantResolver`

| Method | Returns |
| --- | --- |
| `resolve(string $host)` | The company the host names, or null when it names none. |
