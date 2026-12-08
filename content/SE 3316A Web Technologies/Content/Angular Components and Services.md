**Components** define **views**: sets of screen elements that Angular can choose among and modify according to your program's logic and data.

**Services** provide specific functionality that isn't directly related to views. **Service providers** can be **injected** into components as **dependencies** (**dependency injection, DI**), which makes the code modular, reusable and efficient.

**Metadata as decorators:** TypeScript decorators supply the metadata that tells Angular how to use a class.
- A **component's** metadata ties it to a **template** that defines a view. The template combines ordinary HTML with Angular **directives** and **binding markup**, so Angular can modify the HTML before rendering it.
- A **service's** metadata gives Angular what it needs to make the service available to components through DI.

```typescript
@Component({
  selector: 'app-parts',
  template: `<li *ngFor="let p of parts">{{ p.name }}</li>`
})
export class PartsComponent {
  constructor(private partsService: PartsService) {}   // injected
}

@Injectable({ providedIn: 'root' })
export class PartsService { /* talks to the back-end */ }
```
*(Illustrative example, not from the slides.)*

See [[JavaScript Decorators]] and [[Angular]].
