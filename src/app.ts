import * as React from 'react';
import * as ReactNativeScript from 'react-nativescript';
import { MainStack } from './components/MainStack';
import {
  B,
  Code,
  Div,
  H1,
  H2,
  H3,
  H4,
  P,
  Span,
  Input
} from "@triniwiz/nativescript-masonkit/web";
import { Button, Img, View, Br} from "@triniwiz/nativescript-masonkit";


// In NativeScript, the app.ts file is the entry point to your application. You
// can use this file to perform app-level initialization, but the primary
// purpose of the file is to pass control to the app’s first module.

// Controls react-nativescript log verbosity.
// - true: all logs;
// - false: only error logs.
Object.defineProperty(global, '__DEV__', { value: false });

ReactNativeScript.registerElement('view', () => View as never);
ReactNativeScript.registerElement("div", () => Div as never);
ReactNativeScript.registerElement("img", () => Img as never);
ReactNativeScript.registerElement("text", () => Text as never);
ReactNativeScript.registerElement("p", () => P as never);
ReactNativeScript.registerElement("sspan", () => Span as never);
ReactNativeScript.registerElement("b", () => B as never);
ReactNativeScript.registerElement("h1", () => H1 as never);
ReactNativeScript.registerElement("h2", () => H2 as never);
ReactNativeScript.registerElement("h3", () => H3 as never);
ReactNativeScript.registerElement("h4", () => H4 as never);
ReactNativeScript.registerElement("code", () => Code as never);
ReactNativeScript.registerElement("sbutton", () => Button as never);
ReactNativeScript.registerElement("br", () => Br as never);
ReactNativeScript.registerElement("input", () => Input as never);

ReactNativeScript.start(React.createElement(MainStack, {}, null));

// Do not place any code after the application has been started as it will not
// be executed on iOS.
