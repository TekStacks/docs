---
title: Company data
---

A package that keeps records for a company tells the core about them: what to set up for a new company, what goes in
its export, how its history and notifications name them, and where its files are stored.

## New companies

### `CompanyCreatedRegistry`

Steps that run for each new company and client, whichever way it is made: the installer, sign up, the
`company:create` command or a test factory. Steps run in the order they were added.

```php
$this->app->make(\App\Tenancy\CompanyCreatedRegistry::class)
    ->creating(fn (Tenant $tenant) => $tenant->widget_code = WidgetCodes::unique())
    ->organizationCreating(fn (Organization $organization, bool $client) => $organization->widget_code ??= WidgetCodes::unique())
    ->created(fn (Tenant $tenant) => SeedWidgetTypes::for($tenant));
```

| Call | What it does |
| --- | --- |
| `creating(Closure $step)` | Runs as the company's row is about to be inserted. It may set the row's columns. |
| `organizationCreating(Closure $step)` | Runs as an organization's row is about to be inserted, told whether it is a client (false for the first organization a company gets, which is the company itself). It may set the row's columns. |
| `created(Closure $step)` | Runs as the new company, once its first organization, roles and the core's lists exist. |

## The company export

### `ExportRegistry`

A company's export holds every table with its rows. A package keeps out the tables that are only its own machinery,
such as sign in tokens, and adds lines to the export's README.

```php
$this->app->make(\App\Exports\ExportRegistry::class)
    ->skip('widget_tokens')
    ->readme(fn (Tenant $tenant, array $tables) => in_array('widgets', $tables, true) ? "Widgets are in widgets.csv.\n" : '');
```

| Call | What it does |
| --- | --- |
| `skip(string ...$tables)` | Keeps tables out of the export. |
| `readme(Closure $section)` | A section of the README, given the company and the tables written: lines ending in a newline, or an empty string for none. The export runs in a queued job, so read the company you are given, never the current one. |

An export can leave out former records. A package says which rows of its tables are former, which columns only look
like they mark one, and which links keep a former record that a remaining row needs.

```php
$this->app->make(\App\Exports\ExportRegistry::class)
    ->former('widgets', 'archived_at')
    ->notFormer('widgets.closed_at')
    ->keeps('gizmos.widget_id');
```

| Call | What it does |
| --- | --- |
| `former(string $table, string $column, mixed $value = null)` | Marks a table's former records: those with the column set, or with the column holding the value given. |
| `notFormer(string ...$columns)` | Columns, as `table.column`, named like a former state that do not mark a former record. |
| `keeps(string ...$links)` | Required links, as `table.column`, that keep the former record a remaining row names instead of leaving the row out with it. |

## History and notifications

### `NamedKeyRegistry`

Foreign keys a package's audit entries carry, so a record's history shows the linked record's name instead of a key.

```php
$this->app->make(\App\Audit\NamedKeyRegistry::class)->add('widget_id', Widget::class);
```

| Call | What it does |
| --- | --- |
| `add(string $key, string $model)` | Names the model an audit entry's key points at. |

### `ActorTypes`

Who can be recorded as acting in the activity log, by the actor type each entry stores, labeled as the Actor filter
shows them.

```php
$this->app->make(\App\Audit\ActorTypes::class)->add('widget-sync', 'Widget sync');
```

| Call | What it does |
| --- | --- |
| `add(string $type, string $label)` | Adds an actor type after the core's own. |

### `NotificationTargets`

The kinds of record an in-app notification can point at. A notification stores the record's public id in its data
under the kind's name.

```php
use App\Notifications\NotificationTarget;

$this->app->make(\App\Notifications\NotificationTargets::class)->add(new NotificationTarget(
    'widget',
    find: fn (string $id) => Widget::where('public_id', $id)->first(),
    url: fn (Widget $widget) => route('widgets.show', $widget),
    unavailable: 'That widget is no longer available.',
));
```

| Call | What it does |
| --- | --- |
| `add(NotificationTarget $target)` | Adds a kind of record. |

### `NotificationTarget`

| Argument | Meaning |
| --- | --- |
| `kind` | The kind's name, the key the notification's data stores the public id under. |
| `find` | A closure given the public id, returning the record in the current company, or null. |
| `url` | A closure given the record, returning where opening the notification goes. |
| `unavailable` | What a person is told when the record is gone or hidden from them. The two read the same, so a notification never says which. |
| `visible` | A closure given the person and the record, returning whether they may still see it. Their `view` policy when left out. |

## Files and domains

### `FileDisks`

The file disks the storage check (`files:check`) proves, the core's attachments and exports first.

```php
$this->app->make(\App\Files\FileDisks::class)->add('widgets');
```

| Call | What it does |
| --- | --- |
| `add(string ...$disks)` | Adds the disks a package stores files on. |

### `ReservedDomains`

Domains a package serves for every company, such as a mail domain, which the core then treats as its own.

```php
$this->app->make(\App\Admin\ReservedDomains::class)->add(fn () => config('widgets.domain'));
```

| Call | What it does |
| --- | --- |
| `add(Closure $domain)` | Adds a domain, read each time it is asked for so a changed config shows at once. The closure returns null when the package serves none. |

## The Vault

### `VaultModes`

Ways the Vault can keep a company's secrets. With a mode registered, Settings > Vault offers the choice.

```php
$this->app->make(\App\Vault\VaultModes::class)->register(new WidgetVaultMode);
```

| Call | What it does |
| --- | --- |
| `register(VaultMode $mode)` | Adds a mode. A key already registered is refused with an `InvalidArgumentException`. |

### `VaultMode`

A mode that seals in the browser never gives the server a value. The core's own add and edit forms step aside, its
Add and Edit buttons fire the browser events `vault-secret-form` (with `secret` and `fields` when editing) and
`vault-config-form`, and the mode draws its own views and answers its script through `call()`. Its script registers
the Alpine store `vaultKey` with `sealed(value)` and `open(value, recordId)`, which the core's Show, Copy and config
viewers use on what the server hands back.

| Method | Returns or does |
| --- | --- |
| `key()` | Stored in the company's `vault_mode`: lowercase, at most 10 characters. Never change it once released. |
| `label()` | The mode's name. |
| `description()` | What the mode does, shown where it is chosen. |
| `sealsInBrowser()` | Whether the browser seals and opens every value, so the server never holds the key. |
| `view(string $place)` | The Blade view the mode draws at a place, or null for none. Places: `settings` (where the core's Turn on button would be), `index` (the Vault page), `subject` (a record's Secrets) and `configs` (Config backups). Each is included in the core component's view, so `$wire` is that component. |
| `call(VaultPage $page, string $name, array $arguments)` | Answers a call from the mode's script, made through the page's `vaultCall()` (or `turnOnWith()` on Settings, as `turnOn`). Unknown names abort with 404. |
| `seal(Tenant $tenant, Secret $secret, ?array $parts, ?string $sealed)` | What a secret stores after a save, from its parts or what the browser sealed. Null keeps what it holds. |
| `open(Tenant $tenant, Secret $secret, string $part, string $ciphertext)` | One part as handed to the browser: the value, or what the browser opens itself. |
| `filledParts(Tenant $tenant, Secret $secret)` | The parts that hold something, without showing them. |
| `sealConfig(Tenant $tenant, DeviceConfig $config, ?string $text, ?string $sealed)` | Fills a config backup's ciphertext and size from its text, or what the browser sealed. |
| `openConfig(Tenant $tenant, DeviceConfig $config)` | A config backup as handed to the browser. |
| `left(Tenant $tenant)` | Called inside the write that switches to another mode or turns the Vault off. |

## Demo data

### `DemoRegistry`

Demo seeders packages add. `demo:seed` runs each, in the order they were added, after the core has built a demo
company, and `demo:shots` takes their screenshots after the core's.

```php
$this->app->make(\App\Demo\DemoRegistry::class)->add(new WidgetsDemo);
```

| Call | What it does |
| --- | --- |
| `add(DemoSeeder $seeder)` | Adds a seeder. |

### `DemoSeeder`

| Method | Does |
| --- | --- |
| `seed(DemoCompany $company)` | Adds the package's records to a demo company `demo:seed` has just built. It is called with no company set, so do the work inside `$company->run()`, which sets the company, its admin and the present time. |
| `shots(Tenant $tenant)` | The package's screenshots of the demo company for `demo:shots`, each a name, a path and any of the screenshot manifest's settings. Called as that company. |
