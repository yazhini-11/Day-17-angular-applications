**Angular Services:**



**A.Angular Services**



**1.What are Angular services?**



\-Reusable ts class that hold shared data, business logic and functions separate from ur ui components

\-Repeating the same code across multi components u put that logiv in a service and share it across the app





**2.Why Do we need Services?**



\-without services - should write data fetching and code inside components





**three major problems:**



\-Code Duplication

\-Bloated Components(massive and hard to read)

\-Hard to test



**3.Creating Services using Angular:**



\-Generate a service using Angular CLI





ng generate service services/user

ng g s services/user





**It create two files:**





\-user.service.ts

\-user.service.spec.ts



**4.Understanding @Injectable**



\-its a decorator marks class as participant in angular Dependency Injection (DI)



\-it tells angular,

\-This class can be injected two components or other services

\-Other services an be injected into service



**5.Understanding providedIn: 'root'.**



\-{ providedIn : 'root' } - where to register the services and how widely it should be available



\-App - Wide Availability :



\-Registering in 'root' makes the service available everywhere in ur application



**6.Moving Business Logic from Components into Services**



\-Components should only coordinate data for view 

\-services fetch and process it



@component({...})

export class CartComponent {



&#x20;  items = \[

&#x20;     { name: 'pen', price: 10 , instock: true},

&#x20;     { name: 'pencil',price:20 , instock: false }

];



&#x20;  getAvailableTotal():number {

&#x20;    return this.items

&#x20;       .filter(item => item.inStock)

&#x20;       .reduce(sum,item) => sum +item.price,0);

}

}





**7.Sharingg Data Between Multi Components:**





\-When unrelated components( like a Navbar Component and Profile Component ) need to stay in sync a service acts as single source of the truth 



\-Using Angular signals(BehaviourSubject) makes updates automatic across all components







**8.Service Lifecycle and Singleton Services:**





**Service Angular :**



\-Service is class used to share data and functionality between diff components

\-Organize reusable logic such as API calls , data handling and business logic





**Service Lifecycle:**



\-refers to the creation, usage and destruction of a service in an angular application

* Angular manages services using its Dependency Injection(DI) sys
* A service is generally created when it is first requested and destroyed when its injector is destroyed



**Lifecycle steps:**



* creation
* Injection
* Usage
* Destruction





**B. Dependency Injection (DI):**



**1.What is Dependency Injection?**



\-Programming technique where an object or function receives the dependencies it needs from outside instead of creating them itself 

\-Using dependency from constructing it , form of inversion of Control





**2.Why Dependency Injection is used in Angular?**



\-Dependency Injection (DI) used in angular to supply components and services with their helper obj they need rather than forcing them to create those obj themselves





**3.Understanding Angular's Injector:** 



\-Injector is the core engine of Angular's DI sys . Think of it as a registry or container that holder instances of ur services



\-checks its internal cache  to see if an instance of that service already exists



* if it exists the injector returns that existing instance



**4.Injecting Services into Components**



\-Make  a class injectable , u first mark it with the @Injectable() decorator .

* Then u can inject into a component using either modern functional injection ( inject()) or traditional constructor injection



**5.Understanding Service Providers:**



\-It is an instruction manual that tells Angular  injector - obtain a dependency



\-when u register a service u are configuring a provider 

\-In its simplest shorthand form 

\-When someone ask for LoggerService , instantiate the LoggerServie class



**6.Root-Level and Component-Level Providers:**



Provide two things





Root - Level Providers ( providerIn: 'root')



&#x20;      

\-Singleton Behaviour - only one single instance of the service is  created



\-Tree Shakeable - If no component ever injects the service Angular build optimizer removes it frm first bundle





**7.Intro to Hierarchical Injectors:**



\-Angular does not just have one giant injector

\-It build tree of injectors

\-mirror ur application component tree

\-Known as Hierarchical Dependency Injection





**How Resolution works:**



\-Component Injector : 

Angular first checks the components own injector (providers array) 

\-Parent Component Injectors: 



If not found , Angular moves up to the parent component injector 



then the grandparent's and so on up  the  DOM tree





**C. Component Communication:**





\- 1.Parent to Child using @Input()



\-use @Input() when a parent component needs to pass data down to direct child component 





\-Child Component:



\-Decorate a property with @Input() so it can receive

values



\-Parent Template:



\-bind a parent variable to the child property using square brackets \[property ] = "value"



**2.Child to Parent using @Output() and EventEmitter**





EventEmitter :



\-Helper class that creates custom event stream .emit(data) broadcasts the event and payload

\-@Output() - Exposes that EventEmitter to the parent template which listens using parentheses

(eventName) = "handler($event)"





**3. Sharing Data Between Unrelated Components (Services \& Shared State):**



\-Do not have direct parent- child relationship 

passing data through multiple layers



\-inject a singleton Service into both components



* BehaviourSubject
* .asObservable()



**4.Signal - Based Comminication:**



\-Modern Angullar replaces decorator boilerplate manual RxJS subs with signals and reactive wrappers around values



* input()
* output()
* model()





**6.Understanding when to use each communication approach:**







input() - passing data down 1 level



output() - Sending events up 1 level



model() - Two way sync



BehaviorSubject - Sibling or distant components





**D.Angular Signals - Introduction**





**1.Angular Signals:**



\-small container holding value 

* if u change the variable ,code is automatically changed
* with an angular signal the container tracks everywhere its value is read



**2.Understanding signal()**



\-u create a writable signal() function and passing it an initial value





import { Component , signal } from '@angular/core';



@Component({ /\*.....\*/}0



export class CounterComponent {

&#x20;   count = signal(0);

&#x20;    username = signal('Alex);



}



**3.Reading signal Values using ()**



\-A signal is actually getter function

\-To read value stored inside a signal

\-u call it with parentheses()



code snippet:



console.log(this.count());



**4.Updating Value using set ()**



use .set() u want to replace the signal currents value with brand new value  regardless of what the old value was



reset () {



this.count.set(0);

}

change user

&#x20;     this.username.set('Jordan');

}



**5.Updating Values using Update()**



* u want to calculate the new value based on prev value 
* it takes a callback function that receives the current value and return new value





increment() {

&#x20;   this.count.update(currentValue =. currentValue + 1);

}



addItem(newItem:string) {

this.items.update(currentItems => \[...currentItems,newIItemm]);





**6.Understanding Computed:**





\-read only signal that drives value frm other signals



* automatic tracking- detects which signals are read inside function
* It only calculates when it read value





**7.Introduction to Reactive UI Updates:**



\-Before signals - Angular relied heavily on library called zone.js to guess when data mght havchanged 





\-Subscription

\-Notification

\-Targetted Update





**E.Application Architecture:**



**1.Component Responsibility vs Service Responsibility :**





**Component Responsibility :**



&#x20;-It primarily focus on presentation , layout and user interaction



\-Displays data received from services formats it on screen





**Service Responsibility:**



\-Data fetching, state management and business rule

\-Fetches , caches transforms and saves data via API 

\-Executes Actual work triggered by those events



**2.Separating Components and Services :**



When u mix API calls and data transformations is directly inside a UI component





\-Tightly Coupled is nod good for response array format the user role and  renders the HTML



**3.Creating Reusable Services :**



\-act as a single source of truth of specific domain 



eg



\-AuthService

\-CartService

\-NotificationService





**4.Understanding Models and Interfaces**



\-Compile - time contracts used for type checking

\-They add zero weight oof ur final js bundle





* **Interfaces**

\-used for type checking



code snippet:



export interface Cart {

&#x20;    productName : string;

&#x20;    price       : number;

&#x20;    inStock     : boolean;







* **Models**



code snippet:



export class CartItem implements Product {

constructor(

&#x20;   public id:number;

&#x20;   public name:string,



&#x20;   public inStock:boolean





**5.Avoiding Duplicate Business Logic:**



\-Duplicate logic occurs when the same calculation,validation or API mapping is copy pasted across multi components





* **Centralize calculation -** 

move tax calculation and discount rules or permission checks



* **Create Shared utility functions -**

For logic that doesn't rely on app state 

* **Use interceptors or base services -**

Handle repetitive tasks like attaching auth tokens to headers or catching global HTTP





**6.Organizing Application Folders:**





\-org ur folders by feature rather than file 







src/

&#x20; app/

&#x20;   core/

&#x20;     services/

&#x20;         auth.service.ts

&#x20;    shared/ 

&#x20;         components/

&#x20;              button/

&#x20;         utils/

&#x20;              date.helper.ts

&#x20;   

&#x20;     features/

&#x20;          products/

&#x20;              components/

&#x20;              services/

&#x20;              models/

&#x20;     checkout/

&#x20;              components/

&#x20;              services/

&#x20;              models/

&#x20;   app.component.ts







&#x20; 















