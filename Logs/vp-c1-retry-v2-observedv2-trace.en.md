[Chinese original](vp-c1-retry-v2-observedv2-trace.md) · [English document index](../DOCUMENTS.en.md)

<!-- state_doc key=v2-observedv2-trace paradigm=V2 slug=arkts-new-observedv2-and-trace devecocli=1.3.12 -->
# @ObservedV2 decorator and @Trace decorator: Observing class property changes

To enhance the state management framework's ability to observe properties in class objects, developers can use the decorator in the observedv2 section of [@ObservedV2](https://developer.huawei.com/consumer/cn/doc/doccenter-references/api/ts-state-management-observedv2.md) and the decorator in the trace section of [@Trace](https://developer.huawei.com/consumer/cn/doc/doccenter-references/api/ts-state-management-trace.md) to decorate classes and their properties.

@ObservedV2 and @Trace provide the ability to directly observe changes to properties of nested class objects, one of the core capabilities of state management V2. Before reading this document, we recommend reading [State Management Overview](https://developer.huawei.com/consumer/cn/doc/doccenter-capabilities/arkts-state-management-overview.md) to understand the overall capability architecture of state management V2.
> Notes
>
> The @ObservedV2 and @Trace decorators are supported starting from API version 12.
>
> Starting from API version 12, the @ObservedV2 and @Trace decorators are supported in ArkTS widgets.
>
> Starting from API version 12, the @ObservedV2 and @Trace decorators are supported in atomic services.

## Overview

The @ObservedV2 and @Trace decorators decorate classes and their properties, enabling deep observation of the decorated classes and properties:

* The @ObservedV2 and @Trace decorators must be used together. Using either the @ObservedV2 decorator or the @Trace decorator alone has no effect.
* When a property named property decorated with @Trace changes, only the components associated with property are notified to refresh.
* In a nested class, a property named property can trigger a UI refresh only when property is decorated with @Trace and the nested class is decorated with @ObservedV2.
* In an inheritance hierarchy, a property named property in a parent or child class can trigger a UI refresh only when property is decorated with @Trace and the class containing it is decorated with @ObservedV2.
* Changes to properties that are not decorated with @Trace cannot be detected when those properties are used in the UI, and cannot trigger a UI refresh.
* A class using the @ObservedV2 and @Trace decorators must be instantiated with the new operator before changes can be observed.

## Limitations of directly observing changes to properties of nested class objects in state management version V1

The existing state management version V1 cannot directly observe changes to properties of nested class objects.

```TypeScript
@Observed
class Father {
  public son: Son;

  constructor(name: string, age: number) {
    this.son = new Son(name, age);
  }
}

@Observed
class Son {
  public name: string;
  public age: number;

  constructor(name: string, age: number) {
    this.name = name;
    this.age = age;
  }
}

@Entry
@Component
struct Index {
  @State father: Father = new Father('John', 8);

  build() {
    Row() {
      Column() {
        Text(`name: ${this.father.son.name} age: ${this.father.son.age}`)
          .fontSize(50)
          .fontWeight(FontWeight.Bold)
          .onClick(() => {
            // Changes to properties of nested class objects cannot be observed
            this.father.son.age++;
          })
      }
      .width('100%')
    }
    .height('100%')
  }
}
```

![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/62/v3/G9MRCkK6StmWPMq8AjON6w/zh-cn_image_0000002809009341.png?HW-CC-KV=V1&HW-CC-Date=20261102T125438Z&HW-CC-Expire=31536000000&HW-CC-Sign=6D100C6089581D169FD976E500194089352FEA915FF8282AF54F9D774A554B4C)

In the code above, clicking the Text component to increment age does not trigger a UI refresh. This is because the existing state management framework cannot observe changes to the age property in the nested class. The solution in version V1 is to use the [@ObjectLink decorator](https://developer.huawei.com/consumer/cn/doc/doccenter-capabilities/arkts-observed-and-objectlink.md) with a custom component to enable observation.

```TypeScript
@Observed
class Father {
  public son: Son;

  constructor(name: string, age: number) {
    this.son = new Son(name, age);
  }
}

@Observed
class Son {
  public name: string;
  public age: number;

  constructor(name: string, age: number) {
    this.name = name;
    this.age = age;
  }
}

@Component
struct Child {
  // Use an @Observed object with @ObjectLink to enable observation of properties of nested class objects
  @ObjectLink son: Son;

  build() {
    Row() {
      Column() {
        Text(`name: ${this.son.name} age: ${this.son.age}`)
          .fontSize(50)
          .fontWeight(FontWeight.Bold)
          .margin(10)
          .onClick(() => {
            this.son.age++;
          })
      }
      .width('100%')
    }
    .height('100%')
  }
}

@Entry
@Component
struct Index {
  @State father: Father = new Father('John', 8);

  build() {
    Column() {
      Child({ son: this.father.son })
    }
    .width('100%')
  }
}
```

![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/8f/v3/cYhHFZ-WRz6hdmdbkpRySA/zh-cn_image_0000002809049257.gif?HW-CC-KV=V1&HW-CC-Date=20261102T125438Z&HW-CC-Expire=31536000000&HW-CC-Sign=0596C8413F43DF025070B48B10AE2C44757AAF9CDC2B9EAA4A60D723E95C76DB)

Although this approach enables observation of property changes in nested classes, the code becomes very complex and difficult to use when the nesting is deep. The class decorator @ObservedV2 and member variable decorator @Trace were therefore introduced to enhance observation of property changes in nested classes.

## Decorator description

|@ObservedV2 class decorator|Notes|
|:--------------|:--------------------------------|
|Decorator Parameters|None.|
|Class decorator|Decorates a class. It must be placed before the class definition. Use new to create class objects.|

|@Trace member variable decorator|Notes|
|:------------|:----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
|Decorator Parameters|None.|
|Variables that can be decorated|Member properties in a class. Property types can include number, string, boolean, class, [Array](#decorating-arrays-of-primitive-types-with-trace), [Date](#decorating-the-date-type-with-trace), [Map](#decorating-the-map-type-with-trace), and [Set](#decorating-the-set-type-with-trace). @Trace does not support observing Function-type data. Modifying Function-type data decorated with @Trace does not refresh the UI.|

## Observing Changes

Properties decorated with @Trace in a class decorated with @ObservedV2 support change observation. When such a property's value changes, the UI components bound to it refresh.

* Properties decorated with @Trace in nested classes support change observation.

```TypeScript
@ObservedV2
class Son {
  @Trace public age: number = 100;
}

class Father {
  public son: Son = new Son();
}

@Entry
@ComponentV2
struct Index {
  father: Father = new Father();

  build() {
    Column() {
      // Clicking to change age refreshes the Text component
      Text(`${this.father.son.age}`)
        .fontSize(20)
        .margin(10)
        .onClick(() => {
          this.father.son.age++;
        })
    }
    .width('100%')
  }
}
```

![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/4a/v3/cKbfvJoDTk-ZH9iYd_LVvA/zh-cn_image_0000002779849692.gif?HW-CC-KV=V1&HW-CC-Date=20261102T125438Z&HW-CC-Expire=31536000000&HW-CC-Sign=6B671F5AFD029C726A92CFB1B8DDBD23F3F3C2BD920DD6E7935DB915CE42EFBF)

* Properties decorated with @Trace in an inheritance hierarchy support change observation.

```TypeScript
@ObservedV2
class Father {
  @Trace public name: string = 'Tom';
}

class Son extends Father {
}

@Entry
@ComponentV2
struct Index {
  son: Son = new Son();

  build() {
    Column() {
      // Clicking to change name refreshes the Text component
      Text(`${this.son.name}`)
        .fontSize(20)
        .margin(10)
        .onClick(() => {
          this.son.name = 'Jack';
        })
    }
    .width('100%')
  }
}
```

![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/1f/v3/gMjU6YVESFCcVXzfuB3xHQ/zh-cn_image_0000002779689722.gif?HW-CC-KV=V1&HW-CC-Date=20261102T125438Z&HW-CC-Expire=31536000000&HW-CC-Sign=783A11DFAE26FF742B77E23C9D14F2D48E5A236005336DD9E3FCBB21C091A598)

* Static properties decorated with @Trace in a class support change observation.

```TypeScript
@ObservedV2
class Manager {
  @Trace public static count: number = 1;
}

@Entry
@ComponentV2
struct Index {
  build() {
    Column() {
      // Clicking to change count refreshes the Text component
      Text(`${Manager.count}`)
        .fontSize(20)
        .margin(10)
        .onClick(() => {
          Manager.count++;
        })
    }
    .width('100%')
  }
}
```

![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/22/v3/KZhOD9BBSg2u8Axk2OzXNw/zh-cn_image_0000002809009343.gif?HW-CC-KV=V1&HW-CC-Date=20261102T125438Z&HW-CC-Expire=31536000000&HW-CC-Sign=AC169DE3D6ED59D060239A518378ACCD79D7EA0B08EF817A7D387323758FFB0D)

* When @Trace decorates built-in types, it can observe changes caused by their respective APIs:

  |Type|APIs whose changes can be observed|
  |:----|:-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
  |Array|push、pop、shift、unshift、splice、copyWithin、fill、reverse、sort|
  |Date|setFullYear, setMonth, setDate, setHours, setMinutes, setSeconds, setMilliseconds, setTime, setUTCFullYear, setUTCMonth, setUTCDate, setUTCHours, setUTCMinutes, setUTCSeconds, setUTCMilliseconds|
  |Map|set, clear, delete|
  |Set|add, clear, delete|

## Usage restrictions

The @ObservedV2 and @Trace decorators have the following usage restrictions:

* Member properties that are not decorated with @Trace cannot trigger a UI refresh when used in the UI.

```TypeScript
@ObservedV2
class Person {
  public id: number = 0;
  @Trace public age: number = 8;
}

@Entry
@ComponentV2
struct Index {
  person: Person = new Person();

  build() {
    Column() {
      // age is decorated with @Trace and can trigger a UI refresh when used in the UI
      Text(`${this.person.age}`)
        .fontSize(20)
        .margin(10)
        .onClick(() => {
          this.person.age++; // Clicking triggers a UI refresh
        })
      // id is not decorated with @Trace and does not trigger a UI refresh when used in the UI
      Text(`${this.person.id}`) // Does not refresh when id changes
        .fontSize(20)
        .margin(10)
        .onClick(() => {
          this.person.id++; // Clicking does not trigger a UI refresh
        })
    }
    .width('100%')
  }
}
```

![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/b9/v3/NTgCClCbSZSaFavJmOdAKw/zh-cn_image_0000002809049259.gif?HW-CC-KV=V1&HW-CC-Date=20261102T125438Z&HW-CC-Expire=31536000000&HW-CC-Sign=B88C37466724C6BCCE1913DC75ABF7CA617C7F301BBA6F840D6C15DDECFA6318)

* @ObservedV2 can decorate only classes, not custom components.

```ts
@ObservedV2 // Incorrect usage; causes a compile-time error
struct Index {
  build() {
  }
}
```

* @Trace cannot be used in a class that is not decorated with @ObservedV2.

```ts
class User {
  id: number = 0;
  @Trace name: string = 'Tom'; // Incorrect usage; causes a compile-time error
}
```

* @Trace is a decorator for class properties and cannot be used in a struct.

```ts
@ComponentV2
struct Comp {
  @Trace message: string = 'Hello World'; // Incorrect usage; causes a compile-time error

  build() {
  }
}
```

* @ObservedV2 and @Trace cannot be mixed with [@Observed](https://developer.huawei.com/consumer/cn/doc/doccenter-capabilities/arkts-observed-and-objectlink.md) or [@Track](https://developer.huawei.com/consumer/cn/doc/doccenter-capabilities/arkts-track.md).

```ts
@Observed
class User {
  @Trace name: string = 'Tom'; // Incorrect usage; causes a compile-time error
}

@ObservedV2
class Person {
  @Track name: string = 'Jack'; // Incorrect usage; causes a compile-time error
}
```

* Classes decorated with @ObservedV2 and @Trace cannot be mixed with V1 decorators such as [@State](https://developer.huawei.com/consumer/cn/doc/doccenter-capabilities/arkts-state.md); doing so causes a compile-time error.

```TypeScript
// Using the @State decorator as an example
@ObservedV2
class Job {
  @Trace public jobName: string = 'Teacher';
}

@ObservedV2
class Info {
  @Trace public name: string = 'Tom';
  @Trace public age: number = 25;
  public job: Job = new Job();
}

@Entry
@ComponentV2
struct Index {
  // @State info: Info = new Info(); Cannot be mixed; causes a compile-time error
  @Local info: Info = new Info();

  build() {
    Column() {
      Text(`name: ${this.info.name}`)
        .fontSize(20)
        .margin(10)
      Text(`age: ${this.info.age}`)
        .fontSize(20)
        .margin(10)
      Text(`jobName: ${this.info.job.jobName}`)
        .fontSize(20)
        .margin(10)
      Button('change age')
        .width(300)
        .margin(10)
        .onClick(() => {
          this.info.age++;
        })
      Button('Change job')
        .width(300)
        .margin(10)
        .onClick(() => {
          this.info.job.jobName = 'Doctor';
        })
    }
    .width('100%')
  }
}
```

![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/2f/v3/rjJ5h9RGQR-ygVAfm6LiHg/zh-cn_image_0000002779849694.gif?HW-CC-KV=V1&HW-CC-Date=20261102T125438Z&HW-CC-Expire=31536000000&HW-CC-Sign=EA01DEEE8E666015F5D94B4F338EA18184981A145EBED3B35F7E9944BE06E92C)

* Classes that inherit from a class decorated with @ObservedV2 cannot be mixed with V1 decorators such as @State; doing so causes a runtime error.

```TypeScript
// Using the @State decorator as an example
@ObservedV2
class Job {
  @Trace public jobName: string = 'Teacher';
}

@ObservedV2
class Info {
  @Trace public name: string = 'Tom';
  @Trace public age: number = 25;
  public job: Job = new Job();
}

class Message extends Info {
  constructor() {
    super();
  }
}

@Entry
@Component
struct Index {
  // @State message: Message = new Message();  Cannot be mixed; causes a runtime error
  message: Message = new Message();

  build() {
    Column() {
      Text(`name: ${this.message.name}`)
        .fontSize(20)
        .margin(10)
      Text(`age: ${this.message.age}`)
        .fontSize(20)
        .margin(10)
      Text(`jobName: ${this.message.job.jobName}`)
        .fontSize(20)
        .margin(10)
      Button('change age')
        .width(300)
        .margin(10)
        .onClick(() => {
          this.message.age++;
        })
      Button('Change job')
        .width(300)
        .margin(10)
        .onClick(() => {
          this.message.job.jobName = 'Doctor';
        })
    }
    .width('100%')
  }
}
```

* A class using the @ObservedV2 and @Trace decorators must be instantiated with the new operator before changes can be observed.
* Instances of classes decorated with @ObservedV2 cannot be obtained directly through JSON.parse deserialization (property changes cannot be observed on objects obtained directly through JSON.parse deserialization). The third-party library [class-transformer](https://gitcode.com/CPF-ApplicationTPC/openharmony_tpc_samples/tree/master/class-transformer) can be used to enable observation after deserialization. For an example, see [Serialization and Deserialization of Objects Decorated with @ObservedV2](#serialization-and-deserialization-of-objects-decorated-with-observedv2).

## Usage Scenarios

### Nested class Scenario

In the following nested class Scenario, Pencil is the innermost class within Son. Pencil is decorated with @ObservedV2, and its length property is decorated with @Trace, allowing changes to length to be observed.

The @Trace decorator differs in capability from the [@Track](https://developer.huawei.com/consumer/cn/doc/doccenter-capabilities/arkts-track.md) and [@State](https://developer.huawei.com/consumer/cn/doc/doccenter-capabilities/arkts-state.md) decorators in the existing state management framework. @Track enables property-level updates for a class but does not provide deep observation. @State can observe only changes to the object itself and its first level. For Scenarios with multiple nesting levels, observation can be achieved only by encapsulating custom components and using [@Observed](https://developer.huawei.com/consumer/cn/doc/doccenter-capabilities/arkts-observed-and-objectlink.md) with [@ObjectLink](https://developer.huawei.com/consumer/cn/doc/doccenter-capabilities/arkts-observed-and-objectlink.md).

* Click Button('change length'). Because length is decorated with @Trace, changes to it can trigger a refresh of the associated UI component, UINode (1), and output the log "id: 1 renderTimes: x", where x increases with each click.
* son in the custom component Page is a regular variable, so changes are not observed when Button('assign Son') is clicked.
* After clicking Button('assign Son'), clicking Button('change length') does not trigger a UI refresh. This is because the address of son has changed, and its associated UI component is not associated with the latest son.

```TypeScript
import { hilog } from '@kit.PerformanceAnalysisKit';

const DOMAIN = 0x0001;
const TAG = 'ArktsObservedV2AndTrace';

@ObservedV2
class Pencil {
  @Trace public length: number = 21; // When length changes, the associated components refresh
}

class Bag {
  public width: number = 50;
  public height: number = 60;
  public pencil: Pencil = new Pencil();
}

class Son {
  public age: number = 5;
  public school: string = 'some';
  public bag: Bag = new Bag();
}

@Entry
@ComponentV2
struct Page {
  son: Son = new Son();
  renderTimes: number = 0;

  isRender(id: number): number {
    hilog.info(DOMAIN, TAG, `id: ${id} renderTimes: ${this.renderTimes}`);
    this.renderTimes++;
    return 40;
  }

  build() {
    Column() {
      Text('pencil length' + this.son.bag.pencil.length)
        .fontSize(this.isRender(1)) // UINode (1)
        .margin(10)
      Button('change length')
        .width(300)
        .margin(10)
        .onClick(() => {
          // Clicking to change length refreshes UINode (1)
          this.son.bag.pencil.length += 100;
        })
      Button('assign Son')
        .width(300)
        .margin(10)
        .onClick(() => {
          // Because son is not a state variable, UINode (1) cannot be refreshed
          this.son = new Son();
        })
    }
    .width('100%')
  }
}
```

![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/22/v3/Ku04EQV-QS-39rDgd2zjXg/zh-cn_image_0000002779689724.gif?HW-CC-KV=V1&HW-CC-Date=20261102T125438Z&HW-CC-Expire=31536000000&HW-CC-Sign=95A697C6E143998D32C4ABE40FEEF169D5DC57774EA18261FCD6527DFBCAAE04)

### Class inheritance Scenario

@Trace supports class inheritance Scenarios. In both base and derived classes, only properties decorated with @Trace support change observation.

In the following example, the classes GrandFather, Father, Uncle, Son, and Cousin are declared. Their inheritance relationships are shown in the following diagram.

![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/ad/v3/6v3HA0hzTTaamqiXvmSEFA/zh-cn_image_0000002809009345.png?HW-CC-KV=V1&HW-CC-Date=20261102T125438Z&HW-CC-Expire=31536000000&HW-CC-Sign=57347606507108ECB7B5E3A0E7BB03B3B542EB16A6C75DFC45F46E8D8856B6DB)

Create instances of Son and Cousin. Clicking Button('change Son age') and Button('change Cousin age') can trigger a UI refresh.

```TypeScript
import { hilog } from '@kit.PerformanceAnalysisKit';

const DOMAIN = 0x0001;
const TAG = 'ArktsObservedV2AndTrace';

@ObservedV2
class GrandFather {
  // Properties decorated with @Trace support change observation
  @Trace public age: number = 0;

  constructor(age: number) {
    this.age = age;
  }
}

class Father extends GrandFather {
  constructor(father: number) {
    super(father);
  }
}

class Uncle extends GrandFather {
  constructor(uncle: number) {
    super(uncle);
  }
}

class Son extends Father {
  constructor(son: number) {
    super(son);
  }
}

class Cousin extends Uncle {
  constructor(cousin: number) {
    super(cousin);
  }
}

@Entry
@ComponentV2
struct Index {
  son: Son = new Son(0);
  cousin: Cousin = new Cousin(0);
  renderTimes: number = 0;

  isRender(id: number): number {
    hilog.info(DOMAIN, TAG, `id: ${id} renderTimes: ${this.renderTimes}`);
    this.renderTimes++;
    return 40;
  }

  build() {
    Row() {
      Column() {
        Text(`Son ${this.son.age}`)
          .fontSize(this.isRender(1))
          .fontWeight(FontWeight.Bold)
          .margin(10)
        Text(`Cousin ${this.cousin.age}`)
          .fontSize(this.isRender(2))
          .fontWeight(FontWeight.Bold)
          .margin(10)
        Button('change Son age')
          .width(300)
          .margin(10)
          .onClick(() => {
            this.son.age++;
          })
        Button('change Cousin age')
          .width(300)
          .margin(10)
          .onClick(() => {
            this.cousin.age++;
          })
      }
      .width('100%')
    }
    .height('100%')
  }
}
```

![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/3a/v3/_QL6G-HcQ6qNY8yFLzOGXA/zh-cn_image_0000002809049261.gif?HW-CC-KV=V1&HW-CC-Date=20261102T125438Z&HW-CC-Expire=31536000000&HW-CC-Sign=2B101A9CCB385D764E7A91B4A929622DACC1E9C3B1189268A34723D5F09A0BB7)

In inheritance Scenarios, redeclaring an @Trace property in a child class with the same name as a property in the parent class is not recommended, as this may cause unexpected dependency collection. For details, see [Unexpected Dependency Collection Caused by @Trace Properties with the Same Name in Parent and Child Classes in a Lazy Loading Scenario](#unexpected-dependency-collection-caused-by-same-named-trace-properties-in-parent-and-child-classes-in-a-lazy-loading-scenario).

### Decorating arrays of primitive types with @Trace

When @Trace decorates an array, changes made using supported APIs can be observed. For the supported APIs, see [Observing Changes](#observing-changes).

In the following example, the numberArr property in the Arr class decorated with @ObservedV2 is an array decorated with @Trace. When array APIs operate on numberArr, the corresponding changes can be observed. Check the array length to prevent out-of-bounds access.

```TypeScript
let nextId: number = 0;

@ObservedV2
class Arr {
  public id: number = 0;
  @Trace public numberArr: number[] = [];

  constructor() {
    this.id = nextId++;
    this.numberArr = [0, 1, 2];
  }
}

@Entry
@ComponentV2
struct Index {
  arr: Arr = new Arr();

  build() {
    Column() {
      Text(`length: ${this.arr.numberArr.length}`)
        .fontSize(40)
        .margin(10)
      Divider()
      if (this.arr.numberArr.length >= 3) {
        Text(`${this.arr.numberArr[0]}`)
          .fontSize(40)
          .margin(10)
          .onClick(() => {
            this.arr.numberArr[0]++;
          })
        Text(`${this.arr.numberArr[1]}`)
          .fontSize(40)
          .margin(10)
          .onClick(() => {
            this.arr.numberArr[1]++;
          })
        Text(`${this.arr.numberArr[2]}`)
          .fontSize(40)
          .margin(10)
          .onClick(() => {
            this.arr.numberArr[2]++;
          })
      }

      Divider()

      ForEach(this.arr.numberArr, (item: number, index: number) => {
        Text(`${index} ${item}`)
          .fontSize(40)
          .margin(10)
      })

      // numberArr is an array decorated with @Trace
      // When array APIs operate on numberArr, the corresponding changes can be observed
      Button('push')
        .width(300)
        .margin(10)
        .onClick(() => {
          this.arr.numberArr.push(50);
        })

      Button('pop')
        .width(300)
        .margin(10)
        .onClick(() => {
          this.arr.numberArr.pop();
        })

      Button('shift')
        .width(300)
        .margin(10)
        .onClick(() => {
          this.arr.numberArr.shift();
        })

      Button('splice')
        .width(300)
        .margin(10)
        .onClick(() => {
          this.arr.numberArr.splice(1, 0, 60);
        })

      Button('unshift')
        .width(300)
        .margin(10)
        .onClick(() => {
          this.arr.numberArr.unshift(100);
        })

      Button('copywithin')
        .width(300)
        .margin(10)
        .onClick(() => {
          this.arr.numberArr.copyWithin(0, 1, 2);
        })

      Button('fill')
        .width(300)
        .margin(10)
        .onClick(() => {
          this.arr.numberArr.fill(0, 2, 4);
        })

      Button('reverse')
        .width(300)
        .margin(10)
        .onClick(() => {
          this.arr.numberArr.reverse();
        })

      Button('sort')
        .width(300)
        .margin(10)
        .onClick(() => {
          this.arr.numberArr.sort();
        })
    }
    .width('100%')
  }
}
```

![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/6d/v3/bWtAQc1KQR6kaqikePa0tQ/zh-cn_image_0000002779849696.gif?HW-CC-KV=V1&HW-CC-Date=20261102T125438Z&HW-CC-Expire=31536000000&HW-CC-Sign=3EC7E9706BC150A7A8F5290843BA30C3F84AE8D796029C6330149C30C4ABC33C)

### Decorating arrays of objects with @Trace

* @Trace decorates both the object array personList and the age property in the Person class, so changes to either personList or age can be observed.
* Clicking the Text component to change age refreshes the Text component.

```TypeScript
let nextId: number = 0;

@ObservedV2
class Person {
  // @Trace decorates the age property in the Person class so that age can be observed
  @Trace public age: number = 0;

  constructor(age: number) {
    this.age = age;
  }
}

@ObservedV2
class Info {
  public id: number = 0;
  @Trace public personList: Person[] = [];

  constructor() {
    this.id = nextId++;
    this.personList = [new Person(0), new Person(1), new Person(2)];
  }
}

@Entry
@ComponentV2
struct Index {
  info: Info = new Info();

  build() {
    Column() {
      Text(`length: ${this.info.personList.length}`)
        .fontSize(40)
        .margin(10)
      Divider()
      if (this.info.personList.length >= 3) {
        Text(`${this.info.personList[0].age}`)
          .fontSize(40)
          .margin(10)
          .onClick(() => {
            this.info.personList[0].age++;
          })

        Text(`${this.info.personList[1].age}`)
          .fontSize(40)
          .margin(10)
          .onClick(() => {
            this.info.personList[1].age++;
          })

        Text(`${this.info.personList[2].age}`)
          .fontSize(40)
          .margin(10)
          .onClick(() => {
            this.info.personList[2].age++;
          })
      }

      Divider()

      ForEach(this.info.personList, (item: Person, index: number) => {
        Text(`${index} ${item.age}`)
          .fontSize(40)
          .margin(10)
      })
    }
    .width('100%')
  }
}
```

![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/e9/v3/bvSaWdXMSNWxteQp5-PGwA/zh-cn_image_0000002779689726.gif?HW-CC-KV=V1&HW-CC-Date=20261102T125438Z&HW-CC-Expire=31536000000&HW-CC-Sign=A1EEE5052D5D7AD8C8D7BF21988282A383B1EEC35BE78080D82CE13FF3A2CDA0)

### Decorating the Map type with @Trace

* Map-type properties decorated with @Trace support observation of changes caused by API calls, including set, clear, and delete.
* Because the Info class is decorated with @ObservedV2 and the memberMap property is decorated with @Trace, changes can also be observed when Button('init map') is clicked to assign a value to memberMap.

```TypeScript
@ObservedV2
class Info {
  @Trace public memberMap: Map<number, string> = new Map([[0, 'a'], [1, 'b'], [3, 'c']]);
}

@Entry
@ComponentV2
struct MapSample {
  info: Info = new Info();

  build() {
    Row() {
      Column() {
        ForEach(Array.from(this.info.memberMap.entries()), (item: [number, string]) => {
          Text(`${item[0]}`)
            .fontSize(30)
            .margin(10)
          Text(`${item[1]}`)
            .fontSize(30)
            .margin(10)
          Divider()
        })
        // Map-type properties decorated with @Trace support observation of changes caused by API calls
        Button('init map')
          .width(300)
          .margin(10)
          .onClick(() => {
            this.info.memberMap = new Map([[0, 'a'], [1, 'b'], [3, 'c']]);
          })
        Button('set new one')
          .width(300)
          .margin(10)
          .onClick(() => {
            this.info.memberMap.set(4, 'd');
          })
        Button('clear')
          .width(300)
          .margin(10)
          .onClick(() => {
            this.info.memberMap.clear();
          })
        Button('set the key: 0')
          .width(300)
          .margin(10)
          .onClick(() => {
            this.info.memberMap.set(0, 'aa');
          })
        Button('delete the first one')
          .width(300)
          .margin(10)
          .onClick(() => {
            this.info.memberMap.delete(0);
          })
      }
      .width('100%')
    }
    .height('100%')
  }
}
```

![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/b1/v3/jIW57YLZQ8-TYh6lYR3OuQ/zh-cn_image_0000002809009347.gif?HW-CC-KV=V1&HW-CC-Date=20261102T125438Z&HW-CC-Expire=31536000000&HW-CC-Sign=AA7B0A29218C98AB61F39E7581013E1C8057C4B0683BBE443DDBD30BE7620575)

### Decorating the Set type with @Trace

* Set-type properties decorated with @Trace support observation of changes caused by API calls, including add, clear, and delete.
* Because the Info class is decorated with @ObservedV2 and the memberSet property is decorated with @Trace, changes can also be observed when Button('init set') is clicked to assign a value to memberSet.

```TypeScript
@ObservedV2
class Info {
  @Trace public memberSet: Set<number> = new Set([0, 1, 2, 3, 4]);
}

@Entry
@ComponentV2
struct SetSample {
  info: Info = new Info();

  build() {
    Row() {
      Column() {
        ForEach(Array.from(this.info.memberSet.entries()), (item: [number, number]) => {
          Text(`${item[0]}`)
            .fontSize(30)
            .margin(10)
          Divider()
        })
        // Set-type properties decorated with @Trace support observation of changes caused by API calls
        Button('init set')
          .width(300)
          .margin(10)
          .onClick(() => {
            this.info.memberSet = new Set([0, 1, 2, 3, 4]);
          })
        Button('set new one')
          .width(300)
          .margin(10)
          .onClick(() => {
            this.info.memberSet.add(5);
          })
        Button('clear')
          .width(300)
          .margin(10)
          .onClick(() => {
            this.info.memberSet.clear();
          })
        Button('delete the first one')
          .width(300)
          .margin(10)
          .onClick(() => {
            this.info.memberSet.delete(0);
          })
      }
      .width('100%')
    }
    .height('100%')
  }
}
```

![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/0f/v3/F-PoXcMtQcy94tKwE0TEJg/zh-cn_image_0000002809049263.gif?HW-CC-KV=V1&HW-CC-Date=20261102T125438Z&HW-CC-Expire=31536000000&HW-CC-Sign=1DCF7AE83203E53258594BDC2808F3E3A8D7649BD92AB384EA9D177485508360)

### Decorating the Date type with @Trace

* Date-type properties decorated with @Trace support observation of changes caused by API calls, including setFullYear, setMonth, setDate, setHours, setMinutes, setSeconds, setMilliseconds, setTime, setUTCFullYear, setUTCMonth, setUTCDate, setUTCHours, setUTCMinutes, setUTCSeconds, and setUTCMilliseconds.
* Because the Info class is decorated with @ObservedV2 and the selectedDate property is decorated with @Trace, changes can also be observed when Button('set selectedDate to 2023-07-08') is clicked to assign a value to selectedDate.

```TypeScript
@ObservedV2
class Info {
  @Trace public selectedDate: Date = new Date('2021-08-08');
}

@Entry
@ComponentV2
struct DateSample {
  info: Info = new Info();

  build() {
    Column() {
      // Changes caused by API calls can be observed on Date properties decorated with @Trace
      Button('set selectedDate to 2023-07-08')
        .width(300)
        .margin(10)
        .onClick(() => {
          this.info.selectedDate = new Date('2023-07-08');
        })
      Button('increase the year by 1')
        .width(300)
        .margin(10)
        .onClick(() => {
          this.info.selectedDate.setFullYear(this.info.selectedDate.getFullYear() + 1);
        })
      Button('increase the month by 1')
        .width(300)
        .margin(10)
        .onClick(() => {
          this.info.selectedDate.setMonth(this.info.selectedDate.getMonth() + 1);
        })
      Button('increase the day by 1')
        .width(300)
        .margin(10)
        .onClick(() => {
          this.info.selectedDate.setDate(this.info.selectedDate.getDate() + 1);
        })
      DatePicker({
        start: new Date('1970-1-1'),
        end: new Date('2100-1-1'),
        selected: this.info.selectedDate
      })
    }
    .width('100%')
  }
}
```

![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/d2/v3/TnOwE6OfTX2IvAearo-Bcw/zh-cn_image_0000002779849698.gif?HW-CC-KV=V1&HW-CC-Date=20261102T125438Z&HW-CC-Expire=31536000000&HW-CC-Sign=1962E73F163188ABAE350624E86F530FAA2C351FDE0B8D39142053A8C4FE6432)

## Common issues

### Serialization and deserialization of objects decorated with @ObservedV2

Serializing an object decorated with @ObservedV2 adds the __ob_ prefix to properties decorated with @Trace.

```ts
@ObservedV2
class Info {
  @Trace name: string = 'Tom';
  @Trace age: number = 24;
}

let realInfo: Info = new Info();
let jsonResult: string = JSON.stringify(realInfo); // '{"__ob_name":"Tom","__ob_age":24}'
```

An object decorated with @ObservedV2 loses its observability after being serialized with JSON.stringify and then deserialized with JSON.parse.

```ts
@ObservedV2
class Info {
  @Trace name: string = 'Tom';
  @Trace age: number = 24;
}

let realInfo: Info = new Info();
let jsonResult: string = JSON.stringify(realInfo); // '{"__ob_name":"Tom","__ob_age":24}'
let parseInfo: Info = JSON.parse(jsonResult);

// Unlike an object created directly with the new operator, an object obtained through JSON.parse is not actually an instance of Info, so its properties are not observable
let isInfoByNew: boolean = realInfo instanceof Info; // true
let isInfoByParse: boolean = parseInfo instanceof Info; // false
```

The third-party library [class-transformer](https://gitcode.com/CPF-ApplicationTPC/openharmony_tpc_samples/tree/master/class-transformer) can be used to make objects observable after deserialization.

class-transformer can be installed with the following command.

```text
ohpm install class-transformer
```

```ts
import { plainToInstance } from 'class-transformer'; // Import the third-party library
@ObservedV2
class Info {
  @Trace name: string = 'Tom';
  @Trace age: number = 24;
}
let realInfo: Info = new Info();
let jsonResult: string = JSON.stringify(realInfo); // '{"__ob_name":"Tom","__ob_age":24}'
let parseInfo: Info = JSON.parse(jsonResult);

let transformedInfo: Info = plainToInstance(Info, parseInfo);
let isInfoByTransformed: boolean = transformedInfo instanceof Info; // true
```

Scenarios involving multiple levels of nested objects require additional handling, including:

* Remove the __ob_ prefix from the serialized output; otherwise, inner objects cannot be converted correctly.
* Use the @Type decorator provided by the class-transformer library (renamed TypeFromLibrary in the example to distinguish it from the [@Type decorator](https://developer.huawei.com/consumer/cn/doc/doccenter-capabilities/arkts-new-type.md) in state management V2) to mark the types of inner objects.

Using the third-party library's @Type decorator requires installing [reflect-metadata](https://gitcode.com/CPF-ApplicationTPC/openharmony_tpc_samples/tree/master/reflect-metadata).

reflect-metadata can be installed with the following command.

```text
ohpm install reflect-metadata@0.2.1
```

```ts
import { plainToInstance, Type as TypeFromLibrary} from 'class-transformer'; // Import the third-party library
import 'reflect-metadata'; // Required by the third-party library's @Type decorator
@ObservedV2
class Info {
  @Trace name: string = 'Tom';
  @Trace age: number = 24;
}
@ObservedV2
class InfoWrapper {
  // Use the third-party library's @Type decorator (renamed TypeFromLibrary) to mark the types of inner properties
  @TypeFromLibrary(() => Info)
  @Trace info: Info = new Info();
}
let realWrapper: InfoWrapper = new InfoWrapper();
let infoWrapperJson: string = JSON.stringify(realWrapper); // '{"__ob_info":{"__ob_name":"Tom","__ob_age":24}}'
// Remove the '__ob_' prefix from property keys. This is only a demonstration; developers must implement removal of the '__ob_' prefix from keys based on their actual type definitions
let jsonHandled = infoWrapperJson.replaceAll('__ob_', ''); // '{"info":{"name":"Tom","age":24}}'
let wrapperHandled = plainToInstance(InfoWrapper, JSON.parse(jsonHandled));

let isWrapper: boolean = wrapperHandled instanceof InfoWrapper; // true
let isInfo: boolean = (wrapperHandled.info) instanceof Info; // true
```

A complete example of use in the UI follows.

```TypeScript
import { plainToInstance, Type as TypeFromLibrary } from 'class-transformer'; // Import the third-party library
import 'reflect-metadata'; // Required by the third-party library's @Type decorator

// Simulate a JSON key-value object
let testJSON: Record<string, ESObject> = {
  'id': 1,
  'info': {
    'name': 'Tom',
    'age': 24
  },
  'friends': [
    {
      'name': 'John',
      'age': 23
    },
    {
      'name': 'Mary',
      'age': 24
    }
  ]
}

@ObservedV2
class Info {
  @Trace public name?: string;
  @Trace public age?: number;
}

@ObservedV2
class Person {
  public id?: number;
  // Use the third-party library's @Type decorator (renamed TypeFromLibrary) to mark the types of inner properties
  @TypeFromLibrary(() => Info)
  @Trace public info?: Info;
  // Use the third-party library's @Type decorator (renamed TypeFromLibrary) to mark the types of inner properties
  @TypeFromLibrary(() => Info)
  @Trace public friends?: Info[];
}

@Entry
@ComponentV2
struct SerializationAndDeserialization {
  @Local person: Person | undefined = undefined;
  aboutToAppear(): void {
    this.person = plainToInstance(Person, testJSON); // Convert the object directly to a Person instance with plainToInstance
  }

  build() {
    Column() {
      Text(`name: ${this.person?.info?.name}, age: ${this.person?.info?.age}`)
        .fontSize(20)
        .margin(10)
        .onClick(() => {
          if (this.person?.info?.age) {
            this.person!.info!.age++; // The change is observable
          }
        })
      ForEach(this.person?.friends, (item: Info) => {
        Text(`friend name: ${item.name}, age: ${item.age}`)
          .fontSize(20)
          .margin(10)
          .onClick(() => {
            if (item.age) {
              item.age++; // The change is observable
            }
          })
      })

      Button('Refresh Info')
        .width(300)
        .margin(10)
        .onClick(() => {
          let json: string =
            `{
              "id":12,
                "__ob_info":
                  {
                    "__ob_name":"Jimmy",
                    "__ob_age":35
                   },
              "__ob_friends":[
                {
                  "__ob_name":"Bob",
                  "__ob_age":30
                },
                {
                  "__ob_name":"Kevin",
                  "__ob_age":33
                }
              ]
            }`;
          // After removing the '__ob_' prefix, convert the JSON string to a Person object with JSON.parse and plainToInstance
          this.person = plainToInstance(Person, JSON.parse(json.replaceAll('__ob_', '')));
        })
    }
    .width('100%')
  }
}
```

![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/be/v3/qmryXKhzT2yhnX3vZb8bGQ/zh-cn_image_0000002779689728.gif?HW-CC-KV=V1&HW-CC-Date=20261102T125438Z&HW-CC-Expire=31536000000&HW-CC-Sign=1400312864A058C023A94103CEF1ADE6A2B92E38AA24F40EF841302661179BD2)

### Incorrect display of an @ObservedV2 type passed through router

For an @ObservedV2 class passed through router, the property names generated by serialization differ from the original property names in the class. It therefore cannot be cast directly to an @ObservedV2 instance using as; deserialization is required to recreate an @ObservedV2 instance. For deserialization details, see [Serialization and deserialization of objects decorated with @ObservedV2](#serialization-and-deserialization-of-objects-decorated-with-observedv2).

【Incorrect example】

```ts
// Contents of file pages/faqs/RouterIndex.ets

@ObservedV2
export class RouterModel {
  @Trace id: number = -1;
  @Trace info: string = 'default';
}

@Entry
@ComponentV2
struct RouterIndex {
  @Local paramsInfo: RouterModel = new RouterModel();
  onJumpClick(): void {
    this.paramsInfo.id = 0;
    this.paramsInfo.info = 'RouterModel';
    this.getUIContext().getRouter().pushUrl({
      url: 'pages/faqs/ChildPage',
      params: this.paramsInfo // Pass an @ObservedV2 instance to the child page
    }, (err) => {
      if (err) {
        console.error(`Invoke pushUrl failed, code is ${err.code}, message is ${err.message}`);
        return;
      }
      console.info('Invoke pushUrl succeeded.');
    })
  }

  build() {
    Column() {
      Text('Parent page')
        .fontSize(20)
        .margin(10)
      Button('Jump')
        .width(300)
        .margin(10)
        .onClick(() => {
          this.onJumpClick();
        })
    }
    .width('100%')
  }
}
```

```ts
// Contents of file pages/faqs/ChildPage.ets

import { RouterModel } from './RouterIndex';

@Entry
@ComponentV2
struct Detail {
  @Local params?: RouterModel
  aboutToAppear(): void {
    // Incorrect usage! An @ObservedV2 type passed through router cannot be cast directly
    this.params = this.getUIContext().getRouter().getParams() as RouterModel;
  }
  build() {
    Column() {
      Text(`Detail Page: ${this.params?.id} ${this.params?.info}`) // undefined is displayed here because data transfer failed
        .fontSize(20)
        .margin(10)
    }
    .width('100%')
  }
}
```

【Correct example】

```TypeScript
@ObservedV2
export class RouterModel {
  @Trace public id: number = -1;
  @Trace public info: string = 'default';
}

@Entry
@ComponentV2
struct RouterIndex {
  @Local paramsInfo: RouterModel = new RouterModel();
  onJumpClick(): void {
    this.paramsInfo.id = 0;
    this.paramsInfo.info = 'RouterModel';
    this.getUIContext().getRouter().pushUrl({
      url: 'pages/faqs/ChildPage',
      params: this.paramsInfo // Pass an @ObservedV2 instance to the child page
    }, (err) => {
      if (err) {
        console.error(`Invoke pushUrl failed, code is ${err.code}, message is ${err.message}`);
        return;
      }
      console.info('Invoke pushUrl succeeded.');
    })
  }

  build() {
    Column() {
      Text('Parent page')
        .fontSize(20)
        .margin(10)
      Button('Jump')
        .width(300)
        .margin(10)
        .onClick(() => {
          this.onJumpClick();
        })
    }
    .width('100%')
  }
}
```

```TypeScript
import { RouterModel } from './RouterIndex';
import { plainToInstance } from 'class-transformer'; // Import the third-party library

@Entry
@ComponentV2
struct Detail {
  @Local params?: RouterModel
  aboutToAppear(): void {
    this.params =
      plainToInstance(RouterModel, JSON.parse(JSON.stringify(this.getUIContext().getRouter().getParams())));
  }
  build() {
    Column() {
      Text(`Detail Page: ${this.params?.id} ${this.params?.info}`)
        .fontSize(20)
        .margin(10)
    }
    .width('100%')
  }
}
```

![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/16/v3/b07l35Y9RymwEh1LO1H6_Q/zh-cn_image_0000002809009349.gif?HW-CC-KV=V1&HW-CC-Date=20261102T125438Z&HW-CC-Expire=31536000000&HW-CC-Sign=EFB698678686EAE382D5998431C52CED311C30E85AAF284D6ACF29AEB92CC9C1)

### Unexpected dependency collection caused by same-named @Trace properties in parent and child classes in a lazy-loading Scenario

When the framework performs [@Computed](https://developer.huawei.com/consumer/cn/doc/doccenter-capabilities/arkts-new-computed.md) calculations, renders components, or persists [PersistenceV2](https://developer.huawei.com/consumer/cn/doc/doccenter-capabilities/arkts-new-persistencev2.md), it collects dependencies on state variables accessed during execution. If a parent class and a child class declare @Trace properties with the same name, and the child class uses [lazy loading (lazy import)](https://developer.huawei.com/consumer/cn/doc/doccenter-capabilities/arkts-lazy-import.md) and happens to be loaded for the first time during this dependency collection, the child's same-named property triggers a read of the parent's same-named property, causing a dependency on that property to be collected.

As a result, the first modification of this same-named property triggers an unexpected @Computed recalculation, component refresh, or PersistenceV2 persistence write; subsequent modifications do not trigger this unexpected behavior. Declare the @Trace property only in the parent class and let the child class inherit it directly, without redeclaring it. The following example illustrates the @Computed Scenario.

【Incorrect example】

```TypeScript
// LazyImportTraceBase.ets
@ObservedV2
export class Parent {
  @Trace value: number = 0;
}
```

```TypeScript
// LazyImportTraceChild.ets
import { Parent } from './LazyImportTraceBase';

@ObservedV2
export class Child extends Parent {
  @Trace value: number = 0;
  @Trace value2: number = 0;
}
```

```TypeScript
// Lazily load the Child class
import lazy { Child } from './LazyImportTraceChild';

@Entry
@ComponentV2
struct LazyImportTrace {
  @Local count: number = 1;
  child?: Child;

  @Computed
  get doubleCount(): number {
    if (!this.child) {
      // Child is lazily loaded through lazy import and is loaded for the first time during @Computed initialization
      // The parent and child classes declare same-named @Trace value properties, causing a dependency for the current @Computed doubleCount to be collected
      this.child = new Child();
    }
    console.info('execute @Computed doubleCount');
    // Expected behavior: @Computed doubleCount is recalculated only when count changes
    return this.count * 2;
  }

  build() {
    Column({ space: 10 }) {
      Text(`doubleCount ${this.doubleCount}`)
        .fontSize(20)
      Button(`Change child value ${this.child?.value}`)
        .onClick(() => {
          if (this.child) {
            this.child.value++;
          }
        })
      Button(`Change count ${this.count}`)
        .onClick(() => {
          this.count++;
        })
    }
    .width('100%')
    .height('100%')
  }
}
```

【Correct example】

Define value only in the parent class, and let the child class inherit it directly without redeclaring a same-named @Trace property. Only modify LazyImportTraceChild.ets as follows; leave the other code unchanged.

```TypeScript
import { Parent } from './LazyImportTraceBase';

@ObservedV2
export class Child extends Parent {
  // Do not redefine value in the child class; directly inherit the value property decorated with @Trace in the parent class
  @Trace value2: number = 0;
}
```

![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/71/v3/qRNY5oBCTcWsda--guDGvg/zh-cn_image_0000002809049265.gif?HW-CC-KV=V1&HW-CC-Date=20261102T125438Z&HW-CC-Expire=31536000000&HW-CC-Sign=17B7280F8049AFFB0BBC961D267C9EA0B7AFF11CB664DD7ED396A4C3080A7E67)
