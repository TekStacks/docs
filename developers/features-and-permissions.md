---
title: Features and permissions
---

A package names its own features and permissions, so the core can switch them on and off, show them on the Roles page
and know what records they own.

## Features

### `FeatureRegistry`

Every feature key the core knows: its own, then those packages register. On a self-hosted install every feature is
on and nothing is limited; where companies are on plans, a plan decides which features a company has.

```php
$this->app->make(\App\Features\FeatureRegistry::class)->register(...WidgetFeature::cases());
```

| Call | What it does |
| --- | --- |
| `register(FeatureKey ...$features)` | Adds feature keys. A key the core or another package already holds is refused with a `LogicException`. |
| `find(string $key)` | The feature stored under a key, or null. A stored key resolves to the same instance every time, so features compare with `===`. |
| `from(string $key)` | The same, throwing a `ValueError` for a key nothing registered. |
| `all()` | The core's features, then the registered ones in the order they came. |

Check a feature with `$tenant->hasFeature(WidgetFeature::Widgets)`.

### `FeatureKey`

The interface a package's features implement, most simply as a string backed enum. Its `value` is the stored key, at
most 40 characters. Use the `FeatureKeyDefaults` trait for the usual answers and write only what differs.

```php
use App\Features\FeatureKey;
use App\Features\FeatureKeyDefaults;

enum WidgetFeature: string implements FeatureKey
{
    use FeatureKeyDefaults;

    case Widgets = 'widgets';

    public function label(): string { return 'Widgets'; }

    public function isLimit(): bool { return false; }
}
```

| Method | Returns |
| --- | --- |
| `label()` | The feature's name. |
| `isLimit()` | Whether it is a number (a limit) rather than on or off. |
| `description()` | Shown beside the switch or number where plans are edited. |
| `isBuilt()` | Whether it is enforced yet. One that is not is shown as coming soon and never sold. |
| `canBeAddOn()` | Whether a plan may sell it as an add on. Never a limit. |
| `isListed()` | Whether the lists of what a plan includes name it. |
| `pricingNoun()` | The noun a limit is counted in, such as `widgets` in "150 widgets". |
| `limitLine(?int $limit)` | A limit as the pricing and billing pages say it, or null for nothing to show. |
| `pricingHint()` | One sentence for the pricing page, or null. |

### `FeatureKeyDefaults`

A trait with the usual answers for a `FeatureKey`: built, listed, an add on unless it is a limit, no description or
pricing hint, and a limit said as "Unlimited widgets" or "5 widgets". It answers `description()`, `isBuilt()`,
`canBeAddOn()`, `isListed()`, `pricingNoun()`, `limitLine()` and `pricingHint()`, leaving `label()` and `isLimit()` to
the feature.

## Permissions

### `PermissionRegistry`

Permissions a package adds, each in a group on the Roles page, and the built in roles that start with it. Admin holds
every permission.

```php
$this->app->make(\App\Auth\PermissionRegistry::class)
    ->add('Widgets', 'widgets.view', ['label' => 'See widgets', 'sees' => 'widgets'], roles: ['Manager', 'Technician', 'Viewer'])
    ->add('Widgets', 'widgets.manage', ['label' => 'Add and edit widgets', 'requires' => ['widgets.view']], roles: ['Manager']);
```

| Call | What it does |
| --- | --- |
| `add(string $group, string $permission, array $details, array $roles = [])` | Adds a permission to a Roles page group. `$roles` are the built in roles besides Admin that start with it: Manager, Technician or Viewer. |

`$details` says what the permission means on the Roles page:

| Key | Meaning |
| --- | --- |
| `label` | What the Roles page shows. Required. |
| `requires` | Permissions granted with it, such as seeing what it manages. |
| `sees` | For a permission another one requires, what it lets a person see, joined into "Includes seeing ...". |
| `admin_only` | It stays with the Admin role, so no other role can hand itself more. |

Registering a permission makes the core know it: the Roles page lists it, a new company's roles start with it, and
resetting a built in role restores it. The package's own migration still creates the permission and gives it to the
roles existing companies already have.

## Records a feature owns

### `OwnedDataRegistry`

What a package's records under each of its features are. Where companies are on plans, the core uses it to warn
before a move to a plan without the feature, switch the feature off, and delete its records after the grace period
or when the company is deleted.

```php
use App\Billing\OwnedData;

$this->app->make(\App\Billing\OwnedDataRegistry::class)
    ->add(new OwnedData(WidgetFeature::Widgets, counts: fn (Tenant $tenant) => ['widget' => Widget::count()], tables: ['widget_logs', 'widgets']))
    ->trialEmailDone('onboarding-widgets', fn (Tenant $tenant, User $user) => Widget::query()->exists());
```

| Call | What it does |
| --- | --- |
| `add(OwnedData $entry)` | Adds what a feature owns. A feature may have several entries: their counts and tables join the core's own, and the first warning line given wins. |
| `trialEmailDone(string $key, Closure $done)` | Skips the onboarding email with this key for a person when `$done`, given the company and the person, says it is already done. |

### `OwnedData`

What one feature's records are. Every part but the feature is optional.

| Argument | Meaning |
| --- | --- |
| `feature` | The `FeatureKey` the records belong to. |
| `counts` | A closure given the company, returning its records as noun to count. Zeros are left out. |
| `tables` | Tables with a `tenant_id` whose rows are deleted when the feature's records are, deepest first. |
| `files` | A closure given the company that deletes its stored files, when the feature's records are deleted and when the company is. |
| `line` | A closure given the company and its counts, returning the warning's line for the lost feature, or null to leave it to the core. |
| `plurals` | Nouns in the counts whose plural is not the word plus s. |
| `switchOff` | A closure given the company and the reason, that turns the feature off at once when the company no longer has it. Returns true when anything changed. |
| `limitLine` | A closure given the company, the new plan's name and what each limit would be after the move (null is unlimited), returning a warning line for a limit the move would put the company over, or null. |
| `accountDeleting` | A closure given the company that runs before the company's rows are deleted. The closure it returns, if any, runs after. |
| `setupPurging` | A closure given the company that deletes what the package's company created steps made (see `CompanyCreatedRegistry`), when a sign up that was never verified is purged. It runs as that company. |
| `carryOutChoices` | A closure given the company and what it chose for the feature's records (record public id to choice) before a move to a plan without it, run when the move takes effect at renewal. |

## Custom fields and usage

### `CustomFieldTargets`

What a custom field can apply to: the core's equipment, vendors, locations and virtual machines, then what packages
add. The custom fields page, its validation and the API's custom fields endpoints all read it.

```php
use App\Assets\CustomFieldTarget;

$this->app->make(\App\Assets\CustomFieldTargets::class)
    ->add(new CustomFieldTarget('widget', 'Widgets', WidgetFeature::Widgets, api: false));
```

| Call | What it does |
| --- | --- |
| `add(CustomFieldTarget $target)` | Adds a kind of record custom fields can apply to. A key already registered is refused with a `LogicException`. |

### `CustomFieldTarget`

| Argument | Meaning |
| --- | --- |
| `key` | Stored as the field's `applies_to`, such as `widget`. Never change it once released. |
| `label` | Its name on the custom fields page. |
| `feature` | A `FeatureKey` a company needs to add a field for it, or null. |
| `api` | Whether the API lists and accepts its fields. Defaults to true. |

### `UsageRows`

Rows a package adds to a stack in the usage the platform admin sees for a company, each a label and the table whose
rows for that company it counts, after the stack's own.

```php
$this->app->make(\App\Admin\UsageRows::class)->add('assets', 'Widgets', 'widgets');
```

| Call | What it does |
| --- | --- |
| `add(string $stack, string $label, string $table)` | Adds a row to the stack with that key, such as `assets` or `people`. |
