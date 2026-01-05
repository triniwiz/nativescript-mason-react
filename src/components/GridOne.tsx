import { CustomLayoutView, Dialogs } from "@nativescript/core";
import { RouteProp } from "@react-navigation/core";
import * as React from "react";
import {
  NativeScriptProps,
  StyleSheet,
  ViewAttributes,
  NSVElement,
} from "react-nativescript";
import { FrameNavigationProp } from "react-nativescript-navigation";

import { MainStackParamList } from "../NavigationParamList";

import { Button, View, Br } from "@triniwiz/nativescript-masonkit";

import { Div, Span } from "@triniwiz/nativescript-masonkit/web";

type GridOneProps = {
  route: RouteProp<MainStackParamList, "GridOne">;
  navigation: FrameNavigationProp<MainStackParamList, "GridOne">;
};

export type SpanAttributes = ViewAttributes & {
  forwardedRef?: React.RefObject<Span>;
};

export type ButtonAttributes = ViewAttributes & {
  forwardedRef?: React.RefObject<Button>;
};

export type DivAttributes = ViewAttributes & {
  forwardedRef?: React.RefObject<Div>;
};

export type BrAttributes = ViewAttributes & {
  forwardedRef?: React.RefObject<Br>;
};

declare global {
  module JSX {
    interface IntrinsicElements {
      //@ts-ignore
      sbutton: NativeScriptProps<ButtonAttributes, Button>;
      //@ts-ignore
      div: NativeScriptProps<DivAttributes, Div>;
      //@ts-ignore
      br: NativeScriptProps<BrAttributes, Br>;
      //@ts-ignore
      sspan: NativeScriptProps<SpanAttributes, Span>;
    }
  }
}

export function GridOne({ navigation }: GridOneProps) {
  return (
    <div>
      <div style={styles.body}>
        <div style={ styles.wrapper}>
          <div style={{...styles.box, ...styles.header }}>Header</div>
          <div style={{...styles.box, ...styles.sidebar }}>Sidebar</div>
          <div style={{...styles.box, ...styles.sidebar2 }}>Sidebar 2</div>
          <div style={{...styles.box, ...styles.content }}>
            Content
            <br/>
            More content than we had before so this column is now quite tall.
          </div>
          <div style={{...styles.box, ...styles.footer }}>Footer</div>
        </div>
      </div>
    </div>
  );
}

const styles = StyleSheet.create({
  body: {
    margin: "40px",
  },
  wrapper: {
    backgroundColor: "#fff",
    color: "#444",
    display: "grid",
    gridGap: "20px",
    gridTemplateColumns: "20% auto",
    gridTemplateAreas:`
      "header   header"
      "sidebar  content"
      "sidebar2 sidebar2"
      "footer   footer";`
  },
  box: {
    backgroundColor: "#444",
    color: "#fff",
    borderRadius: 5,
    padding: '10',
    fontSize: 16,
  },
  header: {
    backgroundColor: "#999",
    gridArea: "header",
  },
  footer: {
    backgroundColor: "#999",
    gridArea: "footer",
  },
  sidebar: {
    gridArea: "sidebar",
  },
  sidebar2: {
    gridArea: "sidebar2",
    backgroundColor: "#ccc",
    color: "#444",
  },
  content: {
    gridArea: "content",
  },
});