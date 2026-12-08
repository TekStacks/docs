---
title: Routes and schedule
---

A package adds its routes with ordinary `Route::` calls in its provider. Three extension points decide where routes
that are not a company's own pages go, and two put commands on the schedule.

## Routes outside a company's pages

### `CentralRoutes`

Where routes every company shares are registered: a provider's webhook, an unsubscribe link, an identity provider's
return. On a self-hosted install they are on the one host, like any other route. Where companies are served on hosts
of their own, these routes move to shared hosts. Register shared routes through it, so they land in the right place
either way:

```php
$central = $this->app->make(\App\Tenancy\CentralRoutes::class);

$central->app(fn () => Route::post('/widgets/webhook', WidgetWebhook::class)->name('widgets.webhook'));
$central->auth(fn () => Route::get('/widgets/callback', WidgetCallback::class)->name('widgets.callback'));
```

| Call | What it does |
| --- | --- |
| `app(Closure $routes)` | Registers the routes for sign in, sign up and shared links. |
| `auth(Closure $routes)` | Registers the routes an identity provider returns to. |
| `onOwnHosts()` | Whether shared routes have hosts of their own. False on one host, where they share the company's. |

### `AdminSide`

The platform admin side, where the staff of a multi company install work. A self-hosted install has none: the
company's Admins are the platform admins.

```php
$this->app->make(\App\Admin\AdminSide::class)
    ->routes(fn () => Route::get('/widgets', AdminWidgets::class)->name('widgets'));
```

| Call | What it does |
| --- | --- |
| `routes(Closure $routes)` | Registers routes on the admin host behind the staff sign in, named under `admin.`. Without an admin side it registers nothing, so the page simply does not exist. |
| `notify(Notification $notification)` | Sends a notification to every platform admin. Without an admin side it goes to the Admins of the one company. |

### `SignInRedirects`

Where a guest who must sign in is sent, and where a signed in person who opens a guest page goes. By default those are
the company's sign in page and home page. A package that serves a host of its own adds it:

```php
$this->app->make(\App\Auth\SignInRedirects::class)
    ->forHost(fn () => config('widgets.host'), guest: 'widgets.login', user: 'widgets.home');
```

| Call | What it does |
| --- | --- |
| `forHost(Closure $host, string $guest, string $user)` | On the host `$host` returns (read on each request, so a changed config is followed), a guest goes to the `$guest` route and a signed in person to the `$user` route. A host of null is skipped. |

## Scheduled commands

### `ScheduleRegistry`

Puts a package's artisan commands on the schedule, beside the core's own. The scheduler runs them on every install
that runs the core's scheduler, so a self-hoster sets nothing up.

```php
use App\Modules\ScheduledCommand;

$this->app->make(\App\Modules\ScheduleRegistry::class)
    ->add(new ScheduledCommand('widgets:sync', '*/15 * * * *', withoutOverlapping: true, onOneServer: true));
```

| Call | What it does |
| --- | --- |
| `add(ScheduledCommand $command)` | Adds a command to the schedule. Commands run in the order they were added. |
| `all()` | Every added command. |

### `ScheduledCommand`

One scheduled command.

| Argument | Meaning |
| --- | --- |
| `command` | The artisan command's name, such as `widgets:sync`. |
| `cron` | How often it runs, as a cron expression in UTC, such as `30 5 * * *` for daily at 05:30. |
| `parameters` | Its arguments and options, as `Schedule::command()` takes them. Defaults to none. |
| `withoutOverlapping` | Skip a run while the last one is still going. Defaults to false. |
| `onOneServer` | With several servers running the scheduler, run it on one of them only. Defaults to false. |
| `heartbeat` | The name of the monitoring heartbeat it reports to, when a monitoring package is installed. Defaults to none. |
| `alsoOnDemo` | It runs on the public demo site too, not only on real installs. Defaults to false. |

### `NightlyBackup`

The core takes a backup of the install every night, which a company's Admin can turn off in Settings. A package that
backs the install up its own way takes the core's off the schedule for good:

```php
$this->app->make(\App\Backup\NightlyBackup::class)->replace();
```

| Call | What it does |
| --- | --- |
| `replace()` | Leaves `tekstacks:backup` off the schedule, whatever the Settings switch says. The command still runs by hand. |
