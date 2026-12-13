import { Route, Switch } from "wouter";
import Landing from "./pages/index";

export default function App() {
  return <Switch><Route path="/" component={Landing} /></Switch>;
}
