import { Route, Switch } from "wouter";
import Layout from "./components/layout";
import Landing from "./pages/index";
import Features from "./pages/features";
import HowItWorks from "./pages/how-it-works";
import Pricing from "./pages/pricing";
import FAQ from "./pages/faq";
import About from "./pages/about";
import Contact from "./pages/contact";

export default function App() {
  return (
    <Layout>
      <Switch>
        <Route path="/" component={Landing} />
        <Route path="/features" component={Features} />
        <Route path="/how-it-works" component={HowItWorks} />
        <Route path="/pricing" component={Pricing} />
        <Route path="/faq" component={FAQ} />
        <Route path="/about" component={About} />
        <Route path="/contact" component={Contact} />
        <Route>
          <section className="page-intro"><div className="wrap"><div className="eyebrow">404</div><h1>Page not found</h1><p>The page you requested does not exist.</p></div></section>
        </Route>
      </Switch>
    </Layout>
  );
}
