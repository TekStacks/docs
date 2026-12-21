---
title: Developers
---

A package adds to TekStacks without changing the core: its own pages, tables, menu items, scheduled commands, sign in
methods and the records it keeps. This section documents the extension points a package registers into, and the
promise the core makes about keeping them stable.

## How a package plugs in

A package is a Composer package with a Laravel service provider. Composer's auto-discovery finds the provider through
`extra.laravel.providers` in the package's `composer.json`, so installing the package is all it takes; nobody wires it
in by hand.

```json
{
    "name": "acme/widgets",
    "autoload": { "psr-4": { "Acme\\Widgets\\": "src/" } },
    "extra": { "laravel": { "providers": ["Acme\\Widgets\\WidgetsServiceProvider"] } }
}
```

The provider's `boot()` registers the package first, then adds what it brings:

```php
namespace Acme\Widgets;

use App\Http\Middleware\EnsureAccountIsUsable;
use App\Http\Middleware\EnsureUserBelongsToTenant;
use App\Http\Middleware\ResolveTenant;
use App\Modules\ModuleRegistry;
use App\Navigation\Menu;
use App\Navigation\NavigationItem;
use App\Navigation\NavigationRegistry;
use Illuminate\Support\Facades\Route;
use Illuminate\Support\ServiceProvider;
use Livewire\Livewire;

class WidgetsServiceProvider extends ServiceProvider
{
    public function boot(): void
    {
        $this->app->make(ModuleRegistry::class)->register(new WidgetsModule);

        $this->loadMigrationsFrom(__DIR__.'/../database/migrations');
        $this->loadViewsFrom(__DIR__.'/../resources/views', 'widgets');
        Livewire::component('widgets.index', Livewire\WidgetIndex::class);

        Route::middleware(['web', ResolveTenant::class, 'auth', EnsureUserBelongsToTenant::class, 'session.generation:web', EnsureAccountIsUsable::class])
            ->group(fn () => Route::get('/widgets', Livewire\WidgetIndex::class)->name('widgets.index'));

        $this->app->make(NavigationRegistry::class)->add(Menu::Company, new NavigationItem(
            label: 'Widgets', icon: 'heroicon-o-cube', route: 'widgets.index', group: 'Main', position: 45,
        ));
    }
}
```

## Ordinary Laravel calls

Routes, migrations, views, translations, config, commands and Livewire components need no registry. Add them from the
same provider the way any Laravel package does. A signed in company page uses the middleware the core's own pages use,
as in the example above.

| What | Call |
| --- | --- |
| Routes | `Route::get()` and the other `Route::` methods, or `loadRoutesFrom()` |
| Migrations | `loadMigrationsFrom()` |
| Views | `loadViewsFrom()`, with the package's own namespace |
| Livewire components | `Livewire::component()` |
| Artisan commands | `commands()` |
| Config | `mergeConfigFrom()` |

A company's records belong to that company. A model a package adds for them uses the core's `BelongsToTenant` trait,
or `BelongsToOrganization` for anything that belongs to a client, and its writes are logged through the core's audit
trait or `Audit::record()`.

## Extension points

Each extension point is a registry the core binds once in the container. Resolve it with `$this->app->make()` in your
provider's `boot()` and call its registration methods. Most return the registry, so calls chain.

| Page | Registries |
| --- | --- |
| [Registering a package](packages.md) | `ModuleRegistry`, with the `Module`, `AlwaysOn` and `Setting` it takes |
| [Routes and schedule](routes-and-schedule.md) | `AdminSide`, `CentralRoutes`, `SignInRedirects`, `ScheduleRegistry`, `NightlyBackup` |
| [Menus and pages](menus-and-pages.md) | `NavigationRegistry`, `SlotRegistry`, `PageAdditions`, `PageScripts`, `AnalyticsScripts` |
| [Features and permissions](features-and-permissions.md) | `FeatureRegistry`, `PermissionRegistry`, `OwnedDataRegistry`, `CustomFieldTargets`, `UsageRows` |
| [Sign in](sign-in.md) | `SignInProviders`, `SignInContinuations`, `TenantResolverChain` |
| [Company data](company-data.md) | `CompanyCreatedRegistry`, `ExportRegistry`, `NamedKeyRegistry`, `ActorTypes`, `NotificationTargets`, `FileDisks`, `ReservedDomains`, `VaultModes`, `DemoRegistry` |

[Versioning](versioning.md) says what the core promises about all of them, and how a package declares the core
versions it works with.
