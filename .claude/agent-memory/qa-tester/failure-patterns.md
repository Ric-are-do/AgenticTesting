# Failure patterns

- **Click before the page's script runs = native form submit** (contact-list,
  2026-11-24). Pages whose `<form>` handler is attached by a script at the end
  of `<body>` show their heading before the handler exists; a fast click does
  a plain GET submit (URL gets a bare `?`), the form reloads empty and the
  next "page loaded" wait times out. Root cause visible in the trace as
  `/<page>?`. Fix: the page object's `waitUntilLoaded()` also waits for
  `waitForLoadState('load')`. Same idea as automation-exercise's jQuery buttons.
