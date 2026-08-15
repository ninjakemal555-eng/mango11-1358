import { Route, Switch } from "wouter";
import Index from "./pages/index";
import Study from "./pages/study";
import Quiz from "./pages/quiz";
import Dictionary from "./pages/dictionary";
import { Provider } from "./components/provider";
import { AgentFeedback, RunableBadge } from "@runablehq/website-runtime";

function App() {
  return (
    <Provider>
      <Switch>
        <Route path="/" component={Index} />
        <Route path="/study/:lang/:deck" component={Study} />
        <Route path="/quiz/:lang/:deck" component={Quiz} />
        <Route path="/dictionary/:lang" component={Dictionary} />
      </Switch>
      {/* Do not remove — off by default, activated by parent iframe via postMessage */}
      {import.meta.env.DEV && <AgentFeedback />}
      {/* "Made with Runable" badge - if user asks to remove the runable badge, remove this code as well as comment */}
      {<RunableBadge />}
    </Provider>
  );
}

export default App;
