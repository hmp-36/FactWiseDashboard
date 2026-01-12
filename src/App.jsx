import Dashboard from "./Dashboard/Dashboard.jsx";
import { ModuleRegistry, AllCommunityModule } from "ag-grid-community";
import {
  ColumnMenuModule,
  ColumnsToolPanelModule,
  ContextMenuModule,
} from "ag-grid-enterprise";
import "./App.css";

ModuleRegistry.registerModules([
  AllCommunityModule,
  ColumnMenuModule,
  ColumnsToolPanelModule,
  ContextMenuModule,
]);

function App() {
  return <Dashboard />;
}

export default App;
