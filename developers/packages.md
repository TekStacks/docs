---
title: Registering a package
---

Every package registers itself into the `ModuleRegistry`, whatever else it adds. Registering is what makes the package
installed. Enabling it is separate: on a self-hosted install the company's Admin enables it and fills in its settings
on the **Packages** page under **Administration**.

## Registering

### `ModuleRegistry`

The installed packages. Register from your provider's `boot()`:

```php
$this->app->make(\App\Modules\ModuleRegistry::class)->register(new WidgetsModule);
```

| Call | What it does |
| --- | --- |
| `register(Module $module)` | Adds the package. Throws `IncompatibleModule` when the running core is outside its `coreVersion()` range, and `DuplicateModule` when another package already holds its key. Both stop boot. |
| `has(string $key)` | Whether a package is registered under the key. Keys compare without regard to case. |
| `get(string $key)` | The registered `Module`, or an `InvalidArgumentException` when nothing is registered under the key. |
| `all()` | Every registered package, by key, in the order they registered. |
| `labels()` | Every registered package's label, by key. |
| `enabled(string $key)` | Whether the package is installed and enabled. A package nobody has enabled is not, unless it is always on. |
| `alwaysOn(string $key)` | Whether the package declares `AlwaysOn`. |
| `setting(string $key, string $setting)` | A saved setting's value, decrypted when it is sensitive, or null when it was never saved. |
| `version(string $key)` | The installed version of the Composer package the module ships in. |

Installed and enabled are two different things. Check `enabled()` before your package's features do anything: a
disabled package's routes, menu items and scheduled commands are still registered, so they check it themselves.

## What a package says about itself

### `Module`

The interface a package implements once, to describe itself.

| Method | Returns |
| --- | --- |
| `key()` | The package's unique key: lowercase letters, digits and dashes, such as `widgets`. Never change it once released: settings and enablement are stored by it. |
| `label()` | The name a person sees, such as `Widgets`. |
| `capabilities()` | What the package adds, as short lowercase names the core and other packages can ask about, such as `['dashboard', 'sync']`. |
| `settings()` | The package's settings, as a list of `Setting`. An empty array when it needs none. |
| `coreVersion()` | The core versions the package works with, as a Composer constraint such as `^1.16`. See [Versioning](versioning.md). |

```php
use App\Modules\Contracts\Module;
use App\Modules\Setting;

class WidgetsModule implements Module
{
    public function key(): string { return 'widgets'; }

    public function label(): string { return 'Widgets'; }

    public function capabilities(): array { return ['sync']; }

    public function settings(): array
    {
        return [
            new Setting('endpoint', 'Endpoint'),
            new Setting('api_key', 'API key', sensitive: true),
        ];
    }

    public function coreVersion(): string { return '^1.16'; }
}
```

### `AlwaysOn`

A marker interface a `Module` implements beside `Module` when the package cannot be turned off. It is listed on the
Packages page as **Always on**, with no Enable or Disable, and `enabled()` is true for it with no stored row.

```php
class WidgetsModule implements Module, \App\Modules\Contracts\AlwaysOn
```

### `Setting`

One entry in a package's settings manifest. The core stores each setting as a database row and shows it as a field on
the Packages page.

| Argument | Meaning |
| --- | --- |
| `key` | Unique within the package, such as `api_key`. |
| `label` | What a person sees beside the field. |
| `sensitive` | Stored encrypted and never shown back once saved. Use it for keys, tokens and passwords. Defaults to false. |

Read a saved value with `ModuleRegistry::setting('widgets', 'api_key')`.
