import Header from "@/components/shared/Header";
import "@/styles/globals.css";
import "@flaticon/flaticon-uicons/css/solid/all.css";
import type { AppProps } from "next/app";
import { Fragment } from "react";

export default function App({ Component, pageProps }: AppProps) {
  return(
    <Fragment>
      <Header />
      <Component {...pageProps} />
    </Fragment>
  );
}
