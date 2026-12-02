[Chinese original](doc-v2-computed.md) · [English document index](../../../../../../DOCUMENTS.en.md)

<!-- state_doc key=v2-computed paradigm=V2 slug=arkts-new-computed devecocli=1.3.12 -->
# @Computed decorator: computed properties

When developers repeatedly bind the same computation logic to the UI, they can use computed properties from the computed section of [@Computed](https://developer.huawei.com/consumer/cn/doc/doccenter-references/api/ts-state-management-computed.md) to avoid repeated calculations. When a state variable that a computed property depends on changes, the property is calculated only once. This resolves repeated calculations and performance issues caused by reusing the property multiple times in the UI, as shown in the following example.

```TypeScript
@Computed
get sum() {
  return this.count1 + this.count2 + this.count3;
}
```

```TypeScript
Text(`${this.count1 + this.count2 + this.count3}`) // Calculate this.count1 + this.count2 + this.count3
Text(`${this.count1 + this.count2 + this.count3}`) // Recalculate this.count1 + this.count2 + this.count3
Text(`${this.sum}`) // Read the cached value of @Computed sum, avoiding the repeated calculation above
Text(`${this.sum}`) // Read the cached value of @Computed sum, avoiding the repeated calculation above
```

Before reading this document, we recommend reading the componentv2 section of [@ComponentV2](https://developer.huawei.com/consumer/cn/doc/doccenter-capabilities/arkts-create-custom-components.md), [@ObservedV2 and @Trace](https://developer.huawei.com/consumer/cn/doc/doccenter-capabilities/arkts-new-observedv2-and-trace.md), and [@Local](https://developer.huawei.com/consumer/cn/doc/doccenter-capabilities/arkts-new-local.md).
> Notes
>
> The @Computed decorator is supported starting from API version 12.
>
> Starting from API version 12, this decorator is supported in atomic services.
>
> Starting from API version 23, this decorator is supported in ArkTS widgets.

## Overview

@Computed is a method decorator that decorates getter methods. @Computed detects changes in the properties used in the computation and is evaluated only once when those properties change. Modifying variables in @Computed is not recommended; incorrect usage may prevent data from being tracked or cause issues such as appfreeze. For details, see [Usage restrictions](#usage-restrictions).

However, computed properties are not recommended for simple calculations because they introduce overhead themselves. For complex calculations, @Computed can improve performance.

## Decorator description

@Computed syntax:

```ts
@Computed
get varName(): T {
    return value;
}
```

|@Computed method decorator|Notes|
|:-------------|:-------------------------------------------------------------------------------------------------------------------------------------------------------------|
|Supported types|Getter accessors.|
|Initialization from a parent component|Not allowed.|
|Can initialize child components|[@Param](https://developer.huawei.com/consumer/cn/doc/doccenter-capabilities/arkts-new-param.md)。|
|Execution timing|@Computed in @ComponentV2 is initialized when the custom component is created, triggering the @Computed calculation. @Computed in a class decorated with @ObservedV2 is initialized asynchronously after an instance of the class decorated with @ObservedV2 is created, triggering the @Computed calculation. When a state variable involved in the @Computed calculation changes, the computed property is recalculated.|
|Whether assignment is allowed|Properties decorated with @Computed are read-only and cannot be assigned values. For details, see [Usage restrictions](#usage-restrictions).|

## Usage restrictions

* @Computed is a method decorator and can only decorate getter methods.

  ```ts
  @Computed
  get fullName() { // Correct usage
    return this.firstName + ' ' + this.lastName;
  }
  @Computed val: number = 0; // Incorrect usage; causes a compile-time error
  @Computed
  func() { // Incorrect usage; causes a compile-time error
  }
  ```

* A method decorated with @Computed is recalculated only during initialization or when a state variable used in its computation changes. Developers should avoid performing logic other than retrieving data in getter methods decorated with @Computed, as shown in the following example.

  ```ts
  @Entry
  @ComponentV2
  struct Page {
    @Local firstName: string = 'Hua';
    @Local lastName: string = 'Li';
    @Local showFullNameRequestCount: number = 0;
    private fullNameRequestCount: number = 0;

    @Computed
    get fullName() {
      console.info('fullName');
      // Assignment logic is not recommended in @Computed calculations because @Computed is essentially a getter accessor intended to avoid repeated calculations
      // In this example, fullNameRequestCount represents only the number of @Computed calculations, not the number of times fullName is accessed
      this.fullNameRequestCount++;
      return this.firstName + ' ' + this.lastName;
    }

    build() {
      Column() {
        Text(`${this.fullName}`) // Access fullName once
          .fontSize(20)
          .margin(10)
        Text(`${this.fullName}`) // Access fullName once, bringing the total to two accesses; fullName is not recalculated, and its cached value is read
          .fontSize(20)
          .margin(10)

        // Click the Button to retrieve the fullNameRequestCount count
        Text(`count ${this.showFullNameRequestCount}`)
          .fontSize(20)
          .margin(10)
        Button('get fullName')
          .width(300)
          .margin(10)
          .onClick(() => {
            this.showFullNameRequestCount = this.fullNameRequestCount;
          })
      }
      .width('100%')
    }
  }
  ```

  ![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/73/v3/r03_czBHRKSbsI6YxXmt3w/zh-cn_image_0000002779689744.gif?HW-CC-KV=V1&HW-CC-Date=20261102T125439Z&HW-CC-Expire=31536000000&HW-CC-Sign=D49C29BB854B03920B45C8834A7F006124F659625FC58C92CBC9D38B8A2EA8B0)
* In a getter method decorated with @Computed, do not modify properties involved in the calculation, to prevent appfreeze caused by repeated evaluation of the computed property.

  In this example, computing fullName1 changes this.lastName. The change to this.lastName triggers fullName2. Computing fullName2 then changes this.firstName, causing fullName1 to run again. This cycle eventually freezes the app (appfreeze).

  ```ts
  @Entry
  @ComponentV2
  struct Page {
    @Local firstName: string = 'Hua';
    @Local lastName: string = 'Li';

    @Computed
    get fullName1() {
      console.info('fullName1');
      this.lastName += 'a'; // Incorrect: properties involved in the calculation must not be modified
      return this.firstName + ' ' + this.lastName;
    }

    @Computed
    get fullName2() {
      console.info('fullName2');
      this.firstName += 'a'; // Incorrect: properties involved in the calculation must not be modified
      return this.firstName + ' ' + this.lastName;
    }

    build() {
      Column() {
        Text(`${this.fullName1}`)
          .fontSize(20)
          .margin(10)
        Text(`${this.fullName2}`)
          .fontSize(20)
          .margin(10)
      }
      .width('100%')
    }
  }
  ```

* @Computed cannot be used with the two-way binding described in the Overview section of [Two-way binding !!](https://developer.huawei.com/consumer/cn/doc/doccenter-capabilities/arkts-new-binding.md). @Computed decorates a getter accessor, which cannot be synchronized by a child component or assigned a value. A developer-defined setter for a computed property has no effect and causes a compile-time error.

  ```ts
  @ComponentV2
  struct Child {
    @Param double: number = 100;
    @Event $double: (val: number) => void;

    build() {
      Button('ChildChange')
        .width(300)
        .margin(10)
        .onClick(() => {
          this.$double(200);
        })
    }
  }

  @Entry
  @ComponentV2
  struct Index {
    @Local count: number = 100;

    @Computed
    get double() {
      return this.count * 2;
    }

    // Properties decorated with @Computed are read-only; a developer-defined setter has no effect and causes a compile-time error.
    set double(newValue : number) {
      this.count = newValue / 2;
    }

    build() {
      Scroll() {
        Column({ space: 3 }) {
          Text(`${this.count}`)
          // Incorrect usage: properties decorated with @Computed are read-only and cannot be used with two-way binding; this causes a compile-time error.
          Child({ double: this.double!! })
        }
      }
    }
  }
  ```

* @Computed is a capability provided by state management V2 and can only be used in @ComponentV2 and @ObservedV2.

* When using multiple @Computed properties together, watch for circular evaluation to prevent infinite loops during computation.

  ```ts
  @Local a : number = 1;
  @Computed
  get b() {
    return this.a + ' ' + this.c;  // Incorrect usage: creates a cycle b -> c -> b
  }
  @Computed
  get c() {
    return this.a + ' ' + this.b; // Incorrect usage: creates a cycle c -> b -> c
  }
  ```

* The @Computed decorator caches the result calculated by the decorated function. If a state variable that @Computed depends on is modified, the cached result is not updated synchronously. @Computed recalculates the result in the next frame and updates the UI components bound to it. If the value of @Computed is retrieved synchronously after modifying a state variable it depends on, the returned value is the cached @Computed value from before the modification.

  ```ts
  @Entry
  @ComponentV2
  struct Page {
    @Local count: number = 1;

    // Use @Computed to cache calculated data
    @Computed
    get computedDouble(): number {
      return this.count * 2;
    }

    // Use a getter to calculate data directly
    get normalDouble(): number {
      return this.count * 2;
    }

    build() {
      Column() {
        Text(`count: ${this.count}`)
          .fontSize(20)
          .margin(10)
        Text(`double: ${this.computedDouble}`)
          .fontSize(20)
          .margin(10)
        Button('change count')
          .width(300)
          .margin(10)
          .onClick(() => {
            this.count = 10;
            // Synchronously retrieve the value of a regular getter function; the returned value is 20
            console.info('Normal double: ' + this.normalDouble);
            // Synchronously retrieve the value of @Computed; the returned value is the cached value 2 from before the modification, rather than 20
            console.info('Computed double: ' + this.computedDouble);
          })
      }
      .width('100%')
    }
  }
  ```

  ![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/94/v3/KxKiO1riS8yTf-3ZVG6fFg/zh-cn_image_0000002809009365.gif?HW-CC-KV=V1&HW-CC-Date=20261102T125439Z&HW-CC-Expire=31536000000&HW-CC-Sign=391674096D96B7E995E0D3583C3E74C6867F6A7437B462DEB2F4314FE95D4F63)

## Usage Scenarios

### When a property used in the computation changes, the getter accessor decorated with @Computed is evaluated only once

1. Use computed properties in custom components.

   * Click the first Button to change lastName, triggering recalculation of @Computed fullName.
   * this.fullName is bound to two Text components. The fullName logs show that the calculation occurs only once.
   * For the first two Text components, the logic this.lastName + ' '+ this.firstName is evaluated twice.
   * If the calculation logic this.lastName + ' '+ this.firstName is needed in multiple places in the UI, use a computed property to reduce the number of calculations.
   * Click the second Button to increment age; the UI does not change. Because age is not a state variable, only observed changes trigger recalculation of @Computed fullName.

   ```TypeScript
   import { hilog } from '@kit.PerformanceAnalysisKit';

   const TAG = '[Sample_Textcomponent]';
   const DOMAIN = 0xF811;
   const BUNDLE = 'Textcomponent_';

   @Entry
   @ComponentV2
   struct CustomComponentUse {
     @Local firstName: string = 'Li';
     @Local lastName: string = 'Hua';
     age: number = 20; // Cannot trigger Computed

     @Computed
     get fullName() {
       hilog.info(DOMAIN, TAG, BUNDLE + '---------Computed----------');
       return this.firstName + ' ' + this.lastName + this.age;
     }

     build() {
       Column() {
         Text(this.lastName + ' ' + this.firstName)
           .fontSize(20)
           .margin(10)
         Text(this.lastName + ' ' + this.firstName)
           .fontSize(20)
           .margin(10)
         Divider()
         Text(this.fullName)
           .fontSize(20)
           .margin(10)
         Text(this.fullName)
           .fontSize(20)
           .margin(10)
         Button('changed lastName')
           .width(300)
           .margin(10)
           .onClick(() => {
             this.lastName += 'a';
           })

         Button('changed age')
           .width(300)
           .margin(10)
           .onClick(() => {
             this.age++;  // Cannot trigger Computed
           })
       }
     }
   }
   ```

   ![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/62/v3/pwNFSP2FQJGiwcHemQ3ptA/zh-cn_image_0000002809049281.gif?HW-CC-KV=V1&HW-CC-Date=20261102T125439Z&HW-CC-Expire=31536000000&HW-CC-Sign=6428748841EE7BE9F908E6BB32CE3D5924397E2E3B970D56FE1F51B9A53D4911)

   Computed properties introduce performance overhead themselves. Keep the following in mind during application development:
   * For simple calculation logic, computed properties may be unnecessary.
   * If calculation logic is used only once in the view, evaluate it directly without using a computed property.
2. Use computed properties in a class decorated with @ObservedV2.

   Click Button to change lastName, triggering @Computed fullName to be recalculated exactly once.

   ```TypeScript
   import { hilog } from '@kit.PerformanceAnalysisKit';

   const TAG = '[Sample_Textcomponent]';
   const DOMAIN = 0xF811;
   const BUNDLE = 'Textcomponent_';

   @ObservedV2
   class Name {
     @Trace public firstName: string = 'Hua';
     @Trace public lastName: string = 'Li';

     @Computed
     get fullName() {
       hilog.info(DOMAIN, TAG, BUNDLE + '---------Computed----------');
       return this.firstName + ' ' + this.lastName;
     }
   }

   const name: Name = new Name();

   @Entry
   @ComponentV2
   struct ObservedV2ClassUser {
     name1: Name = name;

     build() {
       Column() {
         Text(this.name1.fullName)
           .fontSize(20)
           .margin(10)
         Text(this.name1.fullName)
           .fontSize(20)
           .margin(10)
         // Click Button to change lastName, triggering fullName to be recalculated exactly once
         Button('changed lastName')
           .width(300)
           .margin(10)
           .onClick(() => {
             this.name1.lastName += 'a';
           })
       }
       .width('100%')
     }
   }
   ```

   ![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/be/v3/YM9EVhJsQrm88R8R-MbyKw/zh-cn_image_0000002779849716.gif?HW-CC-KV=V1&HW-CC-Date=20261102T125439Z&HW-CC-Expire=31536000000&HW-CC-Sign=606E2CA19126B214DA4A21F976D6FD886EB001D2B493B4F745AE4BD9845B501F)

### Changes to properties decorated with @Computed can be monitored by @Monitor

The following example shows how to use computed properties to calculate fahrenheit and kelvin, and use @Monitor to monitor changes to the computed properties:

* Click "-" to execute celsius-- -> fahrenheit -> kelvin --> call onKelvinMonitor when kelvin changes.

* Click "+" to execute celsius++ -> fahrenheit -> kelvin --> call onKelvinMonitor when kelvin changes.

  ```TypeScript
  import { hilog } from '@kit.PerformanceAnalysisKit';

  const TAG = '[Sample_Textcomponent]';
  const DOMAIN = 0xF811;
  const BUNDLE = 'Textcomponent_';

  @Entry
  @ComponentV2
  struct ComputedPropertyResolution {
    @Local celsius: number = 20;

    @Computed
    get fahrenheit(): number {
      return this.celsius * 9 / 5 + 32; // C -> F
    }

    @Computed
    get kelvin(): number {
      return (this.fahrenheit - 32) * 5 / 9 + 273.15; // F -> K
    }

    @Monitor('kelvin')
    onKelvinMonitor(mon: IMonitor) {
      hilog.info(DOMAIN, TAG, BUNDLE + 'kelvin changed from' + mon.value()?.before + ' to ' + mon.value()?.now);
    }

    build() {
      Column({ space: 20 }) {
        Row({ space: 20 }) {
          Button('-')
            .onClick(() => {
              this.celsius--;
            })

          Text(`Celsius ${this.celsius.toFixed(1)}`).fontSize(40)

          Button('+')
            .onClick(() => {
              this.celsius++;
            })
        }

        Text(`Fahrenheit ${this.fahrenheit.toFixed(2)}`)
          .fontSize(40)
          .margin(10)
        Text(`Kelvin ${this.kelvin.toFixed(2)}`)
          .fontSize(40)
          .margin(10)
      }
      .width('100%')
    }
  }
  ```

  ![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/e3/v3/eNZFxxkyTISK06D4gxhWdA/zh-cn_image_0000002779689746.gif?HW-CC-KV=V1&HW-CC-Date=20261102T125439Z&HW-CC-Expire=31536000000&HW-CC-Sign=670F9B5CCBA9161CD83B713037DDFF123E711010578D3E0169F18174D2489E2A)

### Properties decorated with @Computed can initialize @Param

The following example uses @Computed to initialize @Param.

* Click Button('-') and Button('+') to change the product quantity. quantity is decorated with @Trace, so changes to it can be observed.

* Changes to quantity trigger recalculation of total and qualifiesForDiscount to calculate the total product price and determine eligibility for a discount.

* Changes to total and qualifiesForDiscount trigger updates to the corresponding Text components in the child component Child.

  ```TypeScript
  @ObservedV2
  class Article {
    @Trace public quantity: number = 0;
    public unitPrice: number = 0;

    constructor(quantity: number, unitPrice: number) {
      this.quantity = quantity;
      this.unitPrice = unitPrice;
    }
  }

  @Entry
  @ComponentV2
  struct ComputingInitParam {
    @Local shoppingBasket: Article[] = [new Article(1, 20), new Article(5, 2)];

    @Computed
    get total(): number {
      return this.shoppingBasket.reduce((acc: number, item: Article) => acc + (item.quantity * item.unitPrice), 0);
    }

    @Computed
    get qualifiesForDiscount(): boolean {
      return this.total >= 100;
    }

    build() {
      Column() {
        Text(`Shopping List: `)
          .fontSize(30)
          .margin(10)
        ForEach(this.shoppingBasket, (item: Article) => {
          Row() {
            Text(`unitPrice: ${item.unitPrice}`)
              .fontSize(20)
              .margin(10)
            // Click Button to decrease quantity, triggering recalculation of total and qualifiesForDiscount
            Button('-')
              .onClick(() => {
                if (item.quantity > 0) {
                  item.quantity--;
                }
              })
            Text(`quantity: ${item.quantity}`)
              .fontSize(20)
              .margin(10)
            // Click Button to increase quantity, triggering recalculation of total and qualifiesForDiscount
            Button('+')
              .onClick(() => {
                item.quantity++;
              })
          }
          .width('100%')

          Divider()
        })
        Child({ total: this.total, qualifiesForDiscount: this.qualifiesForDiscount })
      }
      .alignItems(HorizontalAlign.Start)
    }
  }

  @ComponentV2
  struct Child {
    @Param total: number = 0;
    @Param qualifiesForDiscount: boolean = false;

    build() {
      Row() {
        Text(`Total: ${this.total} `)
          .fontSize(30)
          .margin(10)
        Text(`Discount: ${this.qualifiesForDiscount} `)
          .fontSize(30)
          .margin(10)
      }
    }
  }
  ```

  ![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/e6/v3/ZOb0CBX7RzW-QT62gfx-sg/zh-cn_image_0000002809009367.gif?HW-CC-KV=V1&HW-CC-Date=20261102T125439Z&HW-CC-Expire=31536000000&HW-CC-Sign=28A75A3294E732298DBD83382E78C032ED84E4E1BB153115420379D0AA16A9DE)
