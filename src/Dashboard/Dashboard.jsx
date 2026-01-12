import { useState, useMemo } from "react";
import { AgGridReact } from "ag-grid-react";
import { employees, dataFields } from "./DashboardData.enum";
import { DashboardContainer, Container, Header } from "./Dashboard.style";
import { themeBalham, colorSchemeDark } from "ag-grid-community";

function Dashboard() {
  const [rowData] = useState(employees);
  const [columnDefs] = useState(dataFields);

  const myTheme = themeBalham.withPart(colorSchemeDark).withParams({
    accentColor: "#38bdf8",
    backgroundColor: "#1e293b",
    headerBackgroundColor: "#0f172a",
    headerForegroundColor: "#38bdf8",
    rowHoverColor: "rgba(56, 189, 248, 0.1)",
    selectedRowBackgroundColor: "rgba(56, 189, 248, 0.2)",
    oddRowBackgroundColor: "#243146",
    fontFamily: "'Inter', sans-serif",
    fontSize: "14px",
  });

  const theme = useMemo(() => {
    return myTheme;
  }, []);

  return (
    <Container>
      <Header>
        <h1>Employee Directory</h1>
      </Header>
      <DashboardContainer>
        <AgGridReact
          theme={theme}
          rowData={rowData}
          columnDefs={columnDefs}
          animateRows={true}
          rowDragManaged={true}
        />
      </DashboardContainer>
    </Container>
  );
}

export default Dashboard;
