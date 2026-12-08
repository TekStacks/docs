---
title: Versioning
---

The registries on these pages, the interfaces a package implements and the registration calls it makes, are the
TekStacks core's public API. They follow semantic versioning: breaking one is a major release.

## What the core promises

Every class and interface these pages document carries `@api` in its docblock. Within one major version of the core,
a package built against it keeps working. These are breaking changes, made only in a major release and listed in its
release notes:

- Removing or renaming a registry, a registration call or one of its arguments, or changing what a call does.
- Adding a method to an interface a package implements, such as `Module` or `SignInProvider`.
- Removing a case from an enum of places, such as `Slot` or `Menu`.
- Changing how a stored key is read, so that a key a package already saved means something else.

A minor release may add registries, registration calls, optional arguments with a default, and enum cases. A patch
release changes none of them.

A new enum case reaches a package's code without warning: a `match` over `Slot`, `Menu` or any other core enum that
lists every case today throws an `UnhandledMatchError` when a minor release adds one. Give every `match` over a core
enum a `default` arm.

The promise covers what these pages document. Other core classes are not part of it, even when a package can reach
them.

## Declaring the core versions a package works with

Every package declares the range of core versions it supports with `coreVersion()` on its `Module`, as a Composer
constraint such as `^1.16`. The core reads its own version from the `VERSION` file at the root of the install.

When `ModuleRegistry::register()` is called by a package whose range leaves out the running core, it throws
`IncompatibleModule` and TekStacks stops booting, with a message naming the package, its range and the core's version:

```text
Package Widgets (widgets) supports TekStacks core ^1.16, but this core is 2.0.0. Update the package or the core.
```

A mismatched package fails loudly instead of misbehaving. Set the range to the major version you built against, and
release a new version of the package when a new major version of the core comes out.

## Keys that never change

Several registrations take a key that the core stores: a package's `key()`, a sign in provider's `key()`, a feature's
stored value, a vault mode's `key()`. Stored rows, settings and history are keyed by them, so a key never changes once
a version of the package is released.
