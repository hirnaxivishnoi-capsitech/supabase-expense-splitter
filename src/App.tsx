// import React, { useEffect, useState } from "react";
// import { FluentProvider, webLightTheme, Spinner } from "@fluentui/react-components";
// import { supabase } from "./supabase-client";
// import type { Session } from "@supabase/supabase-js";
// import LoginForm from "./Components/LoginForm";
// import CustomerDashboard from "./Components/CustomerDashboard";

// export default function AuthForm() {
//   const [userData, setUserData] = useState<Session | null>(null);
//   const [initializing, setInitializing] = useState(true);

//   useEffect(() => {
//     supabase.auth.getSession().then(({ data: { session } }) => {
//       setUserData(session);
//       setInitializing(false);
//     });

//     const {
//       data: { subscription },
//     } = supabase.auth.onAuthStateChange((_event, session) => {
//       setUserData(session);
//       setInitializing(false);
//     });

//     return () => {
//       subscription.unsubscribe();
//     };
//   }, []);

//   if (initializing) {
//     return (
//       <FluentProvider theme={webLightTheme}>
//         <div style={{ display: "flex", justifyContent: "center", marginTop: "100px" }}>
//           <Spinner label="Loading session..." />
//         </div>
//       </FluentProvider>
//     );
//   }

//   return (
//     <FluentProvider theme={webLightTheme}>
//       <div style={{ display: "flex", justifyContent: "center", marginTop: "50px", width: "100%" }}>
//         {!userData?.access_token ? (
//           <LoginForm onAuthSuccess={(session) => setUserData(session)} />
//         ) : (
//           <CustomerDashboard userData={userData} onLogout={() => setUserData(null)} />
//         )}
//       </div>
//     </FluentProvider>
//   );
// }

// import React, { useState } from 'react';
// import { 
//   FluentProvider, 
//   webLightTheme, 
//   Tab, 
//   TabList, 
//   makeStyles, 
//   shorthands, 
//   Text 
// } from '@fluentui/react-components';
// import { BriefcaseRegular, PeopleRegular } from '@fluentui/react-icons';
// import { JobsPage } from './Components/JobPosting';
// import { CandidatesPage } from './Components/CandidatesPage';
// import LoginForm from './Components/Auth/Login';
// import type { Session } from '@supabase/supabase-js';

// const useStyles = makeStyles({
//  // Applied directly to FluentProvider
//   providerWrapper: {
//     height: '100vh',
//     width: '100vw',
//     display: 'flex',
//     backgroundColor: '#faf9f8',
//   },
//   sidebar: {
//     width: "240px",
//     minWidth: '240px', 
//     backgroundColor: '#f3f2f1',
//     display: 'flex',
//     flexDirection: 'column',
//     ...shorthands.borderRight('1px', 'solid', '#edebe9'),
//   },
//   logoArea: {
//     padding: '20px',
//     fontWeight: 'bold',
//   },
//   content: {
//     flexGrow: 1,
//     padding: '30px',
//     overflowY: 'auto',
//   },
// });

// export default function App() {
//   const styles = useStyles();
//     const [userData, setUserData] = useState<Session | null>(null);
//   const [selectedTab, setSelectedTab] = useState<any>('jobs');

//   return (
//     <FluentProvider theme={webLightTheme}>
//      {!userData?.access_token ? (
//           <LoginForm onAuthSuccess={(session) => setUserData(session)} />
//         ) : (
//     <div className={styles.providerWrapper}>
//         {/* Sidebar */}
//         <div className={styles.sidebar}>
//           <div className={styles.logoArea}>
//             <Text size={500} weight="bold">ATS Portal</Text>
//           </div>
//           <TabList
//             selectedValue={selectedTab}
//             onTabSelect={(e, data) => setSelectedTab(data?.value)}
//             vertical
//           >
//             <Tab value="jobs" icon={<BriefcaseRegular />}>Job Postings</Tab>
//             <Tab value="candidates" icon={<PeopleRegular />}>Candidates</Tab>
//           </TabList>
//         </div>

//         {/* Workspace */}
//         <div className={styles.content}>
//           {selectedTab === 'jobs' && <JobsPage />}
//           {selectedTab === 'candidates' && <CandidatesPage />}
//         </div>
//     </div>
// )}
//     </FluentProvider>
//   );
// }

import { BrowserRouter, Routes, Route, Navigate, useNavigate } from 'react-router-dom';

import { AuthProvider } from './hooks/useAuth';
import Login from './Components/Auth/Login';
import ProtectedRoute from './Components/Common/ProtectedRoute';
import Dashboard from './Components/Dashboard/Dashboard';
import GroupDetail from './Components/Group/GroupDetail';
import SignUp from './Components/Auth/SignUp';
import Profile from './Components/Profile';
import LandingPage from './Components/Landing/LandingPage';
import PrivacyPolicy from './Components/Legal/PrivacyPolicy';
import TermsOfService from './Components/Legal/TermsOfService';
import FeaturesPage from './Components/Pages/FeaturesPage';
import HowItWorksPage from './Components/Pages/HowItWorksPage';
import FaqPage from './Components/Pages/FaqPage';
import GuidesPage from './Components/Pages/GuidesPage';
import ArticlePage from './Components/Pages/ArticlePage';

function LoginRoute() {
  const navigate = useNavigate();
  return (
    <Login
      onAuthSuccess={() => navigate('/dashboard', { replace: true })}
    />
  );
}

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          {/* Public routes */}
          <Route path="/" element={<LandingPage />} />
          <Route path="/features" element={<FeaturesPage />} />
          <Route path="/how-it-works" element={<HowItWorksPage />} />
          <Route path="/guides" element={<GuidesPage />} />
          <Route path="/guides/:slug" element={<ArticlePage />} />
          <Route path="/faq" element={<FaqPage />} />
          <Route path="/login" element={<LoginRoute />} />
          <Route path="/signup" element={<SignUp />} />
          <Route path="/privacy" element={<PrivacyPolicy />} />
          <Route path="/terms" element={<TermsOfService />} />

          {/* Protected routes */}
          <Route element={<ProtectedRoute />}>
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/groups/:groupId" element={<GroupDetail />} />
            <Route path="/profile" element={<Profile />} />
          </Route>

          {/* Fallback */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;