import styled from "styled-components";

const DashboardContainer = styled.div`
  height: 400px;
  width: 100%;
  text-align: left;
`;

const Container = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 4rem 1.5rem;
  display: flex;
  flex-direction: column;
  gap: 3rem;
`;

const Header = styled.header`
  font-size: 1.25rem;
  font-weight: 800;
  margin: 0;
  background: linear-gradient(135deg, #60a5fa 0%, #c084fc 100%);
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
  letter-spacing: -0.025em;
  filter: drop-shadow(0 0 10px rgba(96, 165, 250, 0.3));
`;

export { DashboardContainer, Container, Header };
