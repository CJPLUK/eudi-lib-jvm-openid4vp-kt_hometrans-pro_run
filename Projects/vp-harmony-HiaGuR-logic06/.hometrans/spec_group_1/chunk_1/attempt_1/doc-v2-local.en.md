[Chinese original](doc-v2-local.md) · [English document index](../../../../../../DOCUMENTS.en.md)

<!-- state_doc key=v2-local paradigm=V2 slug=arkts-new-local devecocli=1.3.12 -->
# @Local Decorator: Internal Component State

To observe changes to variables in a custom component decorated with @ComponentV2, developers can decorate variables with the decorator described in the local section of [@Local](https://developer.huawei.com/consumer/cn/doc/doccenter-references/api/ts-state-management-local.md).

Before reading this document, we recommend reading the componentv2 section of [@ComponentV2](https://developer.huawei.com/consumer/cn/doc/doccenter-capabilities/arkts-create-custom-components.md). For common issues, see [Common Issues with State Variables Within Components](https://developer.huawei.com/consumer/cn/doc/doccenter-capabilities/arkts-state-management-faq-inner-component.md).
> Notes
>
> Starting from API version 12, the @Local decorator is supported in custom components decorated with @ComponentV2.
>
> Starting from API version 12, this decorator is supported in atomic services.
>
> Starting from API version 23, this decorator is supported in ArkTS widgets.

## Overview

@Local represents internal component state, enabling variables within a custom component to observe changes:

* Variables decorated with @Local cannot be initialized externally and must therefore be initialized within the component.

* When a variable decorated with @Local changes, components that use the variable are updated.

* @Local supports observing basic types such as number, boolean, string, Object, and class, as well as built-in types such as [Array](#decorating-array-variables), [Set](#decorating-set-variables), [Map](#decorating-map-variables), and [Date](#decorating-date-variables).

* The observation capabilities of @Local are limited to the decorated variable itself. For simple types, assignments to the variable can be observed; for object types, only assignments to the entire object can be observed; for array types, changes to the entire array and its elements can be observed; for built-in types such as Array, Set, Map, and Date, changes made through API calls can be observed. For details, see [Observing Changes](#observing-changes).

* @Local supports null, undefined, and [union types](#union-types).

## Limitations of the @State Decorator in State Management Version V1

State management V1 uses the [@State decorator](https://developer.huawei.com/consumer/cn/doc/doccenter-capabilities/arkts-state.md) to define basic state variables in components. These variables are commonly used within components as internal state. However, because the @State decorator also allows external initialization, the initial value of an @State-decorated variable is not guaranteed to be the value defined within the component.

```TypeScript
class ComponentInfo {
  public name: string;
  public count: number;
  public message: string;

  constructor(name: string, count: number, message: string) {
    this.name = name;
    this.count = count;
    this.message = message;
  }
}

@Component
struct Child {
  @State componentInfo: ComponentInfo = new ComponentInfo('Child', 1, 'Hello World'); // componentInfo passed by the parent component overrides the initial value

  build() {
    Column() {
      Text(`componentInfo.message is ${this.componentInfo.message}`)
    }
  }
}

@Entry
@Component
struct Index {
  build() {
    Column() {
      Child({ componentInfo: new ComponentInfo('Unknown', 0, 'Error') })
    }
  }
}
```

In the code above, componentInfo, which is used as an internal state variable, can be overridden by passing a new value when initializing the custom component Child. However, Child cannot detect that componentInfo has been initialized externally, which makes managing the custom component's internal state more difficult. The @Local decorator was therefore introduced to represent internal component state.

## Decorator description

|@Local Variable Decorator|Notes|
|:----------|:--------------------------------------------------------------------------------------------|
|Decorator Parameters|None.|
|Supported Variable Types|Basic types such as Object, class, string, number, boolean, and enum, as well as built-in types such as Array, Date, Map, and Set. null, undefined, and union types are supported.|
|Initial Value of the Decorated Variable|Must be initialized locally; external initialization is not allowed.|

## Variable Passing

|Passing Rules|Notes|
|:------|:----------------------------------------------------------------------------------------------------------------|
|Initialization from a parent component|Variables decorated with @Local can only be initialized locally and cannot be initialized with externally supplied values.|
|Initializing Child Components|Variables decorated with @Local can initialize variables decorated with [@Param](https://developer.huawei.com/consumer/cn/doc/doccenter-capabilities/arkts-new-param.md) in child components.|

## Observing Changes

Variables decorated with @Local can observe changes. When a decorated variable changes, the UI components bound to that variable are updated.

* When the decorated variable is of type boolean, string, or number, changes caused by assignments to the variable can be observed.

  ```TypeScript
  @Entry
  @ComponentV2
  struct Index {
    // Number of clicks
    @Local count: number = 0;
    @Local message: string = 'Hello';
    @Local flag: boolean = false;

    build() {
      Column() {
        Text(`${this.count}`)
        Text(`${this.message}`)
        Text(`${this.flag}`)
        Button('change Local')
          .onClick(() => {
            // When @Local decorates a simple type, assignments to the variable can be observed
            this.count++;
            this.message += ' World';
            this.flag = !this.flag;
          })
      }
    }
  }
  ```

* When the decorated variable is a class object, only changes caused by assignments to the entire class object can be observed. Assignments to class member properties cannot be observed directly. Observing class member properties requires the [@ObservedV2](https://developer.huawei.com/consumer/cn/doc/doccenter-capabilities/arkts-new-observedv2-and-trace.md) and [@Trace](https://developer.huawei.com/consumer/cn/doc/doccenter-capabilities/arkts-new-observedv2-and-trace.md) decorators. You can also use [makeObserved](https://developer.huawei.com/consumer/cn/doc/doccenter-capabilities/arkts-new-makeobserved.md) to make the object observable. Note that before API version 19, @Local cannot be used with instances of classes decorated with [@Observed](https://developer.huawei.com/consumer/cn/doc/doccenter-capabilities/arkts-observed-and-objectlink.md). Starting from API version 19, some state management V1V2 interoperability capabilities are supported, allowing @Local and @Observed to be used together. For details, see [Guide to Using State Management V1 and V2 Together (API Version 19 and Later)](https://developer.huawei.com/consumer/cn/doc/doccenter-capabilities/arkts-v1-v2-mixusage.md).

  ```TypeScript
  class RawObject {
    public name: string;

    constructor(name: string) {
      this.name = name;
    }
  }

  @ObservedV2
  class ObservedObject {
    @Trace public name: string;

    constructor(name: string) {
      this.name = name;
    }
  }

  @Entry
  @ComponentV2
  struct Index {
    @Local rawObject: RawObject = new RawObject('rawObject');
    @Local observedObject: ObservedObject = new ObservedObject('observedObject');

    build() {
      Column() {
        Text(`${this.rawObject.name}`)
        Text(`${this.observedObject.name}`)
        Button('change object')
          .onClick(() => {
            // Changes to the entire class object can be observed
            this.rawObject = new RawObject('new rawObject');
            this.observedObject = new ObservedObject('new observedObject');
          })
        Button('change name')
          .onClick(() => {
            // @Local cannot observe class object properties, so changes to rawObject.name cannot be observed
            this.rawObject.name = 'new rawObject name';
            // Because the name property of ObservedObject is decorated with @Trace, changes to observedObject.name can be observed
            this.observedObject.name = 'new observedObject name';
          })
      }
    }
  }
  ```

* When decorating an array of simple types, changes to the entire array or its elements can be observed.

  ```TypeScript
  @Entry
  @ComponentV2
  struct Index {
    @Local numArr: number[] = [1, 2, 3, 4, 5]; // Use @Local to decorate a one-dimensional array variable
    @Local dimensionTwo: number[][] = [[1, 2, 3], [4, 5, 6]]; // Use @Local to decorate a two-dimensional array variable

    build() {
      Column() {
        Text(`${this.numArr[0]}`)
        Text(`${this.numArr[1]}`)
        Text(`${this.numArr[2]}`)
        Text(`${this.dimensionTwo[0][0]}`)
        Text(`${this.dimensionTwo[1][1]}`)
        Button('change array item') // Button 1: Modify a specific element in the array
          .onClick(() => {
            this.numArr[0]++;
            this.numArr[1] += 2;
            this.dimensionTwo[0][0] = 0;
            this.dimensionTwo[1][1] = 0;
          })
        Button('change whole array') // Button 2: Replace the entire array
          .onClick(() => {
            this.numArr = [5, 4, 3, 2, 1];
            this.dimensionTwo = [[7, 8, 9], [0, 1, 2]];
          })
      }
    }
  }
  ```

* When the decorated variable is a nested class or an array of objects, @Local cannot observe changes to properties of deeply nested objects. Observing these properties requires the @ObservedV2 and @Trace decorators.

  ```TypeScript
  @ObservedV2
  class Region {
    @Trace public x: number;
    @Trace public y: number;

    constructor(x: number, y: number) {
      this.x = x;
      this.y = y;
    }
  }

  @ObservedV2
  class Info {
    @Trace public region: Region;
    @Trace public name: string;

    constructor(name: string, x: number, y: number) {
      this.name = name;
      this.region = new Region(x, y);
    }
  }

  @Entry
  @ComponentV2
  struct Index {
    @Local infoArr: Info[] = [new Info('Ocean', 28, 120), new Info('Mountain', 26, 20)];
    @Local originInfo: Info = new Info('Origin', 0, 0);

    build() {
      Column() {
        ForEach(this.infoArr, (info: Info) => {
          Row() {
            Text(`name: ${info.name}`)
            Text(`region: ${info.region.x}-${info.region.y}`)
          }
        })
        Row() {
          Text(`Origin name: ${this.originInfo.name}`)
          Text(`Origin region: ${this.originInfo.region.x}-${this.originInfo.region.y}`)
        }

        Button('change infoArr item')
          .onClick(() => {
            // Because the name property is decorated with @Trace, changes to it can be observed
            this.infoArr[0].name = 'Win';
          })
        Button('change originInfo')
          .onClick(() => {
            // Because the originInfo variable is decorated with @Local, changes to it can be observed
            this.originInfo = new Info('Origin', 100, 100);
          })
        Button('change originInfo region')
          .onClick(() => {
            // Because the x and y properties are decorated with @Trace, changes to them can be observed
            this.originInfo.region.x = 25;
            this.originInfo.region.y = 25;
          })
      }
    }
  }
  ```

* When decorating built-in types, assignments to the entire variable and changes made through API calls can be observed.

  |Type|APIs Whose Changes Can Be Observed|
  |:----|:-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
  |Array|push, pop, shift, unshift, splice, copyWithin, fill, reverse, sort|
  |Date|setFullYear, setMonth, setDate, setHours, setMinutes, setSeconds, setMilliseconds, setTime, setUTCFullYear, setUTCMonth, setUTCDate, setUTCHours, setUTCMinutes, setUTCSeconds, setUTCMilliseconds|
  |Map|set, clear, delete|
  |Set|add, clear, delete|

## Restrictions

The @Local decorator has the following usage restrictions:

* Use @Local only in custom components decorated with [@ComponentV2](https://developer.huawei.com/consumer/cn/doc/doccenter-capabilities/arkts-create-custom-components.md). See the componentv2 section.

  ```ts
  @ComponentV2
  struct MyComponent {
    @Local message: string = 'Hello World'; // Correct usage
    build() {
    }
  }
  @Component
  struct TestComponent {
    @Local message: string = 'Hello World'; // Incorrect usage; causes a compile-time error
    build() {
    }
  }
  ```

* Variables decorated with @Local represent internal component state and cannot be initialized with externally supplied values.

  ```ts
  @ComponentV2
  struct ChildComponent {
    @Local message: string = 'Hello World';
    build() {
    }
  }
  @ComponentV2
  struct MyComponent {
    build() {
      ChildComponent({ message: 'Hello' }) // Incorrect usage; causes a compile-time error
    }
  }
  ```

## Comparison of @Local and @State

The usage and functionality of @Local and @State are compared below:

|Usage|@State|@Local|
|:------|:-----------------------|:-----------------------|
|Parameters|None.|None.|
|Initialization from a parent component|Optional.|External initialization is not allowed.|
|Observation Capabilities|Can observe the variable itself and one level of member properties, but cannot observe deeper changes.|Can observe the variable itself; observing deeper changes requires the @Trace decorator.|
|Data Passing|Can serve as a data source to synchronize state variables in child components.|Can serve as a data source to synchronize state variables in child components.|

## Usage Scenarios

### Observing Changes to the Entire Object

Instances of classes decorated with @ObservedV2 and @Trace can observe changes to deeply nested object properties. However, assigning a new value to the entire object does not update the UI. Decorating the object with @Local enables observation of changes to the object itself.

```TypeScript
@ObservedV2
class Info {
  @Trace public name: string;
  @Trace public age: number;

  constructor(name: string, age: number) {
    this.name = name;
    this.age = age;
  }
}

@Entry
@ComponentV2
struct Index {
  info: Info = new Info('Tom', 25);
  @Local localInfo: Info = new Info('Tom', 25);

  build() {
    Row() {
      Column() {
        Text(`info: ${this.info.name}-${this.info.age}`) // Text1
          .margin(10)
        Text(`localInfo: ${this.localInfo.name}-${this.localInfo.age}`) // Text2
          .margin(10)
        Button('change info&localInfo')
          .onClick(() => {
            this.info = new Info('Lucy', 18); // Text1 does not update
            this.localInfo = new Info('Lucy', 18); // Text2 updates
          })
          .margin(10)
      }
      .width('100%')
    }
    .height('100%')
  }
}
```

![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/11/v3/rtiEkUfDSWaUZn5NIp0e-w/zh-cn_image_0000002809049239.gif?HW-CC-KV=V1&HW-CC-Date=20261102T125438Z&HW-CC-Expire=31536000000&HW-CC-Sign=B212E70461234720B85DB5D7D6B35D256FAFD7534EEA3795CF1F605DAC0211BF)

### Decorating Array Variables

When the decorated object is an Array, assignments to the entire Array can be observed. Data in the Array can also be updated by calling the Array APIs push, pop, shift, unshift, splice, copyWithin, fill, reverse, and sort.

```TypeScript
class Fruit {
  public name: string;

  constructor(name: string) {
    this.name = name;
  }
}

@Entry
@ComponentV2
struct Index {
  @Local fruits: Fruit[] = [new Fruit('apple'), new Fruit('banana')]; // Use @Local to decorate an Array variable

  build() {
    Row() {
      Column() {
        ForEach(this.fruits, (item: Fruit) => {
          Text(`${item.name}`)
            .fontSize(20)
            .margin(10)
        })
        // Reassign the entire array, triggering a UI update
        Button('Reset array')
          .onClick(() => {
            this.fruits = [new Fruit('strawberry'), new Fruit('blueberry')];
          })
          .width(300)
          .margin(10)
        // Add an array element, triggering a UI update
        Button('Push element')
          .onClick(() => {
            this.fruits.push(new Fruit('cherry'));
          })
          .width(300)
          .margin(10)
        // Reverse the array elements, triggering a UI update
        Button('Reverse array')
          .onClick(() => {
            this.fruits.reverse();
          })
          .width(300)
          .margin(10)
        // Fill the array with the same element, triggering a UI update
        Button('Fill array')
          .onClick(() => {
            this.fruits.fill(new Fruit('apple'));
          })
          .width(300)
          .margin(10)
      }
      .width('100%')
    }
    .height('100%')
  }
}
```

![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/1e/v3/VPXB2RVWSNeRMHyDC3PNJg/zh-cn_image_0000002779849674.gif?HW-CC-KV=V1&HW-CC-Date=20261102T125438Z&HW-CC-Expire=31536000000&HW-CC-Sign=07A026DD4E0D83CDDE1355543054F5A2180EFBBDF7511D5F2016A3B840811179)

### Decorating Date Variables

When the decorated object is a Date, assignments to the entire Date can be observed. Data in the Date can also be updated by calling the Date APIs setFullYear, setMonth, setDate, setHours, setMinutes, setSeconds, setMilliseconds, setTime, setUTCFullYear, setUTCMonth, setUTCDate, setUTCHours, setUTCMinutes, setUTCSeconds, and setUTCMilliseconds.

```TypeScript
@Entry
@ComponentV2
struct DatePickerExample {
  @Local selectedDate: Date = new Date('2021-08-08'); // Use @Local to decorate a Date variable

  build() {
    Row() {
      Column() {
        // Assign a new Date instance to selectedDate, triggering a UI update
        Button('set selectedDate to 2023-07-08')
          .onClick(() => {
            this.selectedDate = new Date('2023-07-08');
          })
          .margin(10)
          .width(300)
        // Call the Date API setFullYear to change the year, triggering a UI update
        Button('increase the year by 1')
          .onClick(() => {
            this.selectedDate.setFullYear(this.selectedDate.getFullYear() + 1);
          })
          .margin(10)
          .width(300)
        // Call the Date API setMonth to change the month, triggering a UI update
        Button('increase the month by 1')
          .onClick(() => {
            this.selectedDate.setMonth(this.selectedDate.getMonth() + 1);
          })
          .margin(10)
          .width(300)
        // Call the Date API setDate to change the day of the month, triggering a UI update
        Button('increase the day by 1')
          .onClick(() => {
            this.selectedDate.setDate(this.selectedDate.getDate() + 1);
          })
          .margin(10)
          .width(300)
        DatePicker({
          start: new Date('1970-1-1'),
          end: new Date('2100-1-1'),
          selected: this.selectedDate
        }).margin(20)
      }
      .width('100%')
    }
    .height('100%')
  }
}
```

![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/86/v3/ShcIK5H7Sgi8_ZTBHj4kjw/zh-cn_image_0000002779689704.gif?HW-CC-KV=V1&HW-CC-Date=20261102T125438Z&HW-CC-Expire=31536000000&HW-CC-Sign=27803F3F8CE7386D8A8B4B02AD8EF7A086C4A8886271E150F00BE1DE0D6B81ED)

### Decorating Map Variables

When the decorated object is a Map, assignments to the entire Map can be observed. Data in the Map can also be updated by calling the Map APIs set, clear, and delete.

```TypeScript
@Entry
@ComponentV2
struct MapSample {
  @Local fruits: Map<string, number> = new Map([['apple', 1], ['banana', 2]]); // Use @Local to decorate a Map variable

  build() {
    Row() {
      Column() {
        ForEach(Array.from(this.fruits.entries()), (item: [string, number]) => {
          Text(`key: ${item[0]}, value: ${item[1]}`)
            .fontSize(20)
            .margin(10)
        })
        // Add a key-value pair, triggering a UI update
        Button('Set entry cherry')
          .onClick(() => {
            this.fruits.set('cherry', 3);
          })
          .width(300)
          .margin(10)
        // Update a key-value pair, triggering a UI update
        Button('Update entry apple')
          .onClick(() => {
            this.fruits.set('apple', 4);
          })
          .width(300)
          .margin(10)
        // Delete a key-value pair, triggering a UI update
        Button('Delete entry apple')
          .onClick(() => {
            this.fruits.delete('apple');
          })
          .width(300)
          .margin(10)
        // Reassign the entire Map, triggering a UI update
        Button('Reset map')
          .onClick(() => {
            this.fruits = new Map([['strawberry', 9], ['blueberry', 8]]);
          })
          .width(300)
          .margin(10)
        // Clear the Map, triggering a UI update
        Button('Clear map')
          .onClick(() => {
            this.fruits.clear();
          })
          .width(300)
          .margin(10)
      }
      .width('100%')
    }
    .height('100%')
  }
}
```

![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/a7/v3/Qnpy0891QemLuEreFL9yLQ/zh-cn_image_0000002809009325.gif?HW-CC-KV=V1&HW-CC-Date=20261102T125438Z&HW-CC-Expire=31536000000&HW-CC-Sign=644970659FBC175CE5C349DC61EB4A42822941E8548C5783881B1D6611249BBC)

### Decorating Set Variables

When the decorated object is a Set, assignments to the entire Set can be observed. Data in the Set can also be updated by calling the Set APIs add, clear, and delete.

```TypeScript
@Entry
@ComponentV2
struct SetSample {
  @Local fruits: Set<string> = new Set(['apple', 'banana']); // Use @Local to decorate a Set variable

  build() {
    Row() {
      Column() {
        ForEach(Array.from(this.fruits.entries()), (item: [string, string]) => {
          Text(`${item[0]}`)
            .fontSize(20)
            .margin(10)
        })
        // Add an element, triggering a UI update
        Button('Add element')
          .onClick(() => {
            this.fruits.add('cherry');
          })
          .width(300)
          .margin(10)
        // Delete an element, triggering a UI update
        Button('Delete element apple')
          .onClick(() => {
            this.fruits.delete('apple');
          })
          .width(300)
          .margin(10)
        // Reassign the entire Set to trigger a UI refresh
        Button('Reset set')
          .onClick(() => {
            this.fruits = new Set(['strawberry', 'blueberry']);
          })
          .width(300)
          .margin(10)
        // Clear the Set to trigger a UI refresh
        Button('Clear set')
          .onClick(() => {
            this.fruits.clear();
          })
          .width(300)
          .margin(10)
      }
      .width('100%')
    }
    .height('100%')
  }
}
```

![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/d7/v3/HxTzpNmbTRKCfkBJWi9Qfg/zh-cn_image_0000002809049241.gif?HW-CC-KV=V1&HW-CC-Date=20261102T125438Z&HW-CC-Expire=31536000000&HW-CC-Sign=3B8B24E9841A722774702D82E6E650CC69F65F3B579F3379FC1B60E22B486FA3)

### Union types

@Local supports null, undefined, and union types. In the following example, the type of count is number | undefined. Clicking changes the type of count, and the UI refreshes accordingly.

```TypeScript
@Entry
@ComponentV2
struct Index {
  @Local count: number | undefined = 10; // Use @Local to decorate a union-type variable

  build() {
    Row() {
      Column() {
        Text(`count: ${this.count}`)
        // Switch the union-type variable from number to undefined to trigger a UI refresh
        Button('change to undefined')
          .onClick(() => {
            this.count = undefined;
          })
          .width(300)
          .margin(10)
        // Switch the union-type variable from undefined to number to trigger a UI refresh
        Button('change to number')
          .onClick(() => {
            this.count = 10;
          })
          .width(300)
          .margin(10)
      }
      .width('100%')
    }
    .height('100%')
  }
}
```

![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/1d/v3/Pxq1z1UuQmuhJ8ttoWiRaQ/zh-cn_image_0000002779849676.gif?HW-CC-KV=V1&HW-CC-Date=20261102T125438Z&HW-CC-Expire=31536000000&HW-CC-Sign=C499889AC203D2D710DF291943EA270439884E574B3BA2165C3CAC5A471C15F2)

## Common issues

### Abnormal animateTo animation effects in state management V2

In the following Scenario, [animateTo](https://developer.huawei.com/consumer/cn/doc/doccenter-references/api/arkts-apis-uicontext-uicontext.md) in the animateto section does not currently support direct use in state management V2.

```TypeScript
@Entry
@ComponentV2
struct Index {
  @Local w: number = 50; // Width
  @Local h: number = 50; // Height
  @Local message: string = 'Hello';

  build() {
    Column() {
      Button('change size')
        .margin(20)
        .onClick(() => {
          // Additional changes are made before the animation runs
          this.w = 100;
          this.h = 100;
          this.message = 'Hello World';
          this.getUIContext().animateTo({
            duration: 1000
          }, () => {
            this.w = 200;
            this.h = 200;
            this.message = 'Hello ArkUI';
          })
        })
      Column() {
        Text(`${this.message}`)
      }
      .backgroundColor('#ff17a98d')
      .width(this.w)
      .height(this.h)
    }
  }
}
```

In the code above, the developer expects the following animation: the green rectangle changes its dimensions from 100 to 200, and the string changes from Hello World to Hello ArkUI. However, because animateTo is currently incompatible with the refresh mechanism of V2, the additional changes made before the animation do not take effect. The actual animation displayed is as follows: the green rectangle changes its dimensions from 50 to 200, and the string changes from Hello to Hello ArkUI.

![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/ca/v3/u5GjZRU2QyKeoyI2QWd2nw/zh-cn_image_0000002779689706.gif?HW-CC-KV=V1&HW-CC-Date=20261102T125438Z&HW-CC-Expire=31536000000&HW-CC-Sign=6A21FDD93177BB9DD58D6F516AB5C5FAEF26AF1109B11AB68EDE2CEC3543EF8F)

Starting from API version 22, you can use the [applySync API](https://developer.huawei.com/consumer/cn/doc/doccenter-capabilities/arkts-new-applysync-flushupdates-flushuiupdates.md) to achieve the expected display effect.

```TypeScript
import { UIUtils } from '@kit.ArkUI';

@Entry
@ComponentV2
struct Index {
  @Local w: number = 50; // Width
  @Local h: number = 50; // Height
  @Local message: string = 'Hello';

  build() {
    Column() {
      Button('change size')
        .margin(20)
        .onClick(() => {
          // Additional changes are made before the animation runs
          UIUtils.applySync(() => {
            this.w = 100;
            this.h = 100;
            this.message = 'Hello World';
          })
          this.getUIContext().animateTo({
            duration: 1000
          }, () => {
            this.w = 200;
            this.h = 200;
            this.message = 'Hello ArkUI';
          })
        })
      Column() {
        Text(`${this.message}`)
      }
      .backgroundColor('#ff17a98d')
      .width(this.w)
      .height(this.h)
    }
  }
}
```

This works by using the applySync API to synchronously refresh state variable changes within the closure, then running the original animation to achieve the expected effect.

![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/f8/v3/trtMLbbCRJSIlwx11iKsyQ/zh-cn_image_0000002809009327.gif?HW-CC-KV=V1&HW-CC-Date=20261102T125438Z&HW-CC-Expire=31536000000&HW-CC-Sign=5BB25524BE0F0554CF0A8333F78809CE6FE8C7E154548EDDC4340BC81A7C4A3B)
