# Employee Management System (Day 17)
Run: `npm install`, then `npm start`, and open http://localhost:4200 (needs a Node version supported by Angular 20).

## Services, DI and signals
- A **service** holds data and business logic, so components only handle the UI.
- **Dependency Injection**: a component asks for a service and Angular's injector supplies it. `providedIn: 'root'` gives one shared instance; a component's `providers` creates a separate one for it and its children.
- A **signal** is a value that tells the UI when it changes. Read with `()`, write with `set()` or `update()`; `computed()` derives values from other signals.

## Where each task is
1. employee.service.ts, employee.model.ts
2. employee-list, employee-details (component-level provider demo is in the 02 task folder)
3. @Input and @Output in dashboard, employee-list, employee-form, employee-details
4. employee-list and employee-summary share the service
5. employee-statistics

## Angular CLI equivalents
`ng generate service services/employee`, `ng generate component components/employee-list`
(These files were written by hand, with each component in a single file.)

## Screenshots to take
Employees table, add success message, validation error, edit, search and filter, Statistics.
