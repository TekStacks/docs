---
title: Menus and pages
---

A package draws its own pages with Livewire. To put something on the core's menus and pages, it registers it in one of
these registries, and the core draws it beside its own.

Everything added here only hides what a person may not use. A menu item, section or action that names a permission or
feature is left out for someone without it, but the package's routes and actions still check their own permission and
feature.

## Menus

### `NavigationRegistry`

Menu items for the company sidebar and the platform admin sidebar.

```php
use App\Navigation\Menu;
use App\Navigation\NavigationItem;

$this->app->make(\App\Navigation\NavigationRegistry::class)->add(Menu::Company, new NavigationItem(
    label: 'Widgets', icon: 'heroicon-o-cube', route: 'widgets.index', group: 'Main', position: 45,
    permission: 'widgets.view', activeWhen: 'widgets.*',
));
```

| Call | What it does |
| --- | --- |
| `add(Menu $menu, NavigationItem $item)` | Adds an item to a menu. |
| `visible(Menu $menu, ?Tenant $tenant, ?Authorizable $user)` | The items a person sees, by group, each group sorted by position. The sidebars call it. |

### `Menu`

The menus a package can add to.

| Case | Menu |
| --- | --- |
| `Menu::Company` | The company sidebar. |
| `Menu::Admin` | The platform admin sidebar, on installs with an admin side. |

### `NavigationItem`

One menu item.

| Argument | Meaning |
| --- | --- |
| `label` | What a person sees, such as `Widgets`. |
| `icon` | A Blade icon name, such as `heroicon-o-cube`. Items inside a collapsible group (Configure, Administration) are drawn without it. |
| `route` | The route name the item links to. |
| `group` | The group it is drawn in. The company sidebar's groups are `Main` (the first, headed by the company's name), `Resources`, `Configure` and `Administration`; the admin sidebar's is `Platform`. Any other name is a group of the package's own, drawn after the core's. |
| `position` | Its place within the group, lowest first. The core's own items take 10, 20, 30 and so on, so 15 sits between the first and second. Defaults to 0. |
| `feature` | A `FeatureKey` the company must have. An item with one never shows outside a company. |
| `permission` | The permission the signed in person must hold, such as `widgets.view`. |
| `parameters` | The route's parameters. |
| `activeWhen` | Route name patterns that mark the item current, such as `widgets.*`. The route itself when left out. |
| `component` | A Livewire component the company sidebar draws in place of the link, in `Main`, `Resources` or a group of the package's own. It is given `active`, draws its own `<x-app.sidebar-link>`, and checks the feature and permission again on every redraw. Use it for an item that shows a live count. |

## Places on core pages

### `SlotRegistry`

Sections, table columns, row actions, modal fields and dashboard figures, each added to a `Slot`.

```php
use App\Slots\Section;
use App\Slots\Slot;
use App\Slots\TableColumn;
use Filament\Tables\Columns\TextColumn;

$this->app->make(\App\Slots\SlotRegistry::class)
    ->section(Slot::AssetPage, new Section('widgets.asset-panel', permission: 'widgets.view'))
    ->column(Slot::Users, new TableColumn(fn () => TextColumn::make('widget_count')->label('Widgets')));
```

| Call | What it does |
| --- | --- |
| `section(Slot $slot, Section $section)` | Adds a Livewire component as a card on the slot's page. |
| `column(Slot $slot, TableColumn $column)` | Adds a column to the slot's table, after its own. |
| `rowAction(Slot $slot, RowAction $action)` | Adds a row action to the slot's table. |
| `field(Slot $slot, FormField $field)` | Adds a field to the slot's modal, after its own. |
| `figure(Slot $slot, Figure $figure)` | Adds a figure to the slot's dashboard card, after its own. |

The relations columns and row actions read are eager loaded together. When two of them constrain the same relation
under the same key, the one added last wins.

### `Slot`

The places on core pages that take what packages add.

| Case | Where | Takes |
| --- | --- | --- |
| `Slot::Security` | Every account's own Security page, a company user's and a platform admin's alike. | Sections |
| `Slot::CompanySecurity` | A company user's own Security page only, after the passkeys and before Signed in sessions. | Sections |
| `Slot::Users` | The company's Users table. | Sections below the table, columns and row actions (after the actions that change a person, before Deactivate) |
| `Slot::Reactivate` | The Users table's Reactivate modal. | Fields, whose values reach the `UserReactivated` event as its options |
| `Slot::Employees` | The company's Employees page, above the table. | Sections |
| `Slot::EmployeesCard` | The dashboard's Employees card. | Figures |
| `Slot::AdminCompany` | The platform admin's page for one company. | Sections below its summary, each given the company as `company`, and columns on its users table |
| `Slot::AdminCompanies` | The platform admin's Companies table. | Row actions, after Manage |
| `Slot::AssetPage` | An asset's page, after its own panels and before History. | Sections, each given the asset as `subject` |
| `Slot::EmployeePage` | An employee's page, after its own panels. | Sections, each given the employee as `subject` |
| `Slot::Layout` | Every signed in company page, once after the page's own content. | Sections, such as a panel that slides out |
| `Slot::ProfileMenu` | The profile menu on every signed in company page, after Help guides. | Sections, each drawn as one `<li>` |

### `Section`

A Livewire component drawn as a card among the page's own. It brings its own actions and its own
`<x-filament-actions::modals />`.

| Argument | Meaning |
| --- | --- |
| `component` | The Livewire component's name, as the package registered it, such as `widgets.asset-panel`. |
| `position` | Its place among the slot's sections, lowest first. Sections at one position keep the order they were added. Defaults to 0. |
| `permission` | The permission the signed in person must hold. |
| `feature` | A `FeatureKey` the company must have. A section with one never shows outside a company. |

### `TableColumn`

| Argument | Meaning |
| --- | --- |
| `column` | A closure that builds the Filament column, called once for each table that draws it. |
| `with` | The relations the column reads, eager loaded as `Builder::with()` takes them. |
| `explanation` | A sentence for the page's explanation, saying what the column shows. |
| `permission` | The permission the signed in person must hold. |

### `RowAction`

Drawn as an icon, like every row action.

| Argument | Meaning |
| --- | --- |
| `action` | A closure that builds the action, called once for each table that draws it. It returns an `App\Filament\Action`, never Filament's own action class, so the row is addressed by its public id. |
| `with` | The relations the action reads, eager loaded as `Builder::with()` takes them. |
| `permission` | The permission the signed in person must hold. |

### `FormField`

| Argument | Meaning |
| --- | --- |
| `field` | A closure given the record the modal is about, returning a Filament form component, or null when it does not apply to that record. |
| `permission` | The permission the signed in person must hold. |

### `Figure`

A number on a dashboard card.

| Argument | Meaning |
| --- | --- |
| `label` | What the figure is, such as `Widgets synced`. |
| `when` | A closure given the company, returning whether it has the figure at all. |
| `value` | A closure given the company, returning the value. It runs only when the card is drawn. |
| `permission` | The permission the signed in person must hold. |

## Documentation pages

### `PageAdditions`

What a package adds to the company's documentation pages.

```php
use App\Docs\PageBadge;

$this->app->make(\App\Docs\PageAdditions::class)
    ->columns(['widget_synced' => 'boolean'])
    ->badge(fn (DocPage $page) => $page->widget_synced ? new PageBadge('Synced') : null)
    ->listBadge(fn (DocPage $page) => $page->widget_synced ? new PageBadge('Synced') : null, ['widget_synced']);
```

| Call | What it does |
| --- | --- |
| `action(Closure $action)` | An action in the page's header, after Pin and before Archive. The closure is given a closure that returns the page, since the page is not loaded yet when the action is built. Its name must be unique on the page; it hides itself with `visible()`. |
| `badge(Closure $badge)` | A badge after the page's Revisions link: a `PageBadge`, or null where the page has none. |
| `listBadge(Closure $badge, array $columns)` | A badge beside the page's title in the library's tree and a folder's list. Only the tree's own columns and those named in `$columns` are loaded, so name every `doc_pages` column the closure reads. |
| `columns(array $casts)` | The columns the package's own migration adds to `doc_pages`, with the cast each is read with. The package writes them; the core never fills them. |
| `archiveNote(Closure $note)` | A sentence added to Archive's confirmation for the page, or null where there is nothing to add. |

### `PageBadge`

| Argument | Meaning |
| --- | --- |
| `label` | What the badge says. |
| `url` | Where it links, or null for a badge that is not a link. |

## Scripts

### `PageScripts`

Vite entries added to every page drawn in the app's layout, after the core's own script, so what they register on
`alpine:init` is there before Alpine starts.

```php
$this->app->make(\App\Frontend\PageScripts::class)->add('packages/widgets/resources/js/widgets.js');
```

| Call | What it does |
| --- | --- |
| `add(string $entry)` | Adds a Vite entry, by its path from the root of the install. Adding one twice adds it once. |

The core's Vite config builds the `resources/js/*.js` and `resources/css/*.css` files of each package in the install's `packages/` folder as entries of their own, so a package that adds a script is placed there and the app's assets are built again after it is added.

### `AnalyticsScripts`

Analytics scripts loaded on every page, the public shared file and QR pages included. Each is served from a route of
the package's own and loaded as a module (`<script type="module">`); a name with no route loads nothing.
The core loads no analytics script by default: only a package that registers one adds it.

```php
$this->app->make(\App\Frontend\AnalyticsScripts::class)->add('stats.script');
```

| Call | What it does |
| --- | --- |
| `add(string $route)` | Adds a script by the name of the route that serves it. Adding one twice adds it once. |
