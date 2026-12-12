
import { useState } from "react";
import "./App.css";
import Dashboard from "./pages/dashboard";
import { AuthProvider } from "./pages/AuthContext";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Login from "./pages/login";
import ProtectedAPI from "./pages/protectedApi";
import {OpenBookProvider,Hello}  from "./pages/OpenBook";
 
 

function App() {
 return (
      <>
      <AuthProvider>
            <Router>
                <Routes>

                    <Route path="/login" element={<Login />} />

                    <Route
                        path="/dashboard"
                        element={
                            <ProtectedAPI>
                                <Dashboard />
                            </ProtectedAPI>
                        }
                    />

                    <Route
                        path="/openbook/:bookId"
                        element={
                            <ProtectedAPI>
                                 
                                    <Hello />
                                 
                            </ProtectedAPI>
                        }
                    />

                     

                </Routes>
            </Router>
        </AuthProvider>
      


      </>
  

                        
    );
 
    }
export default App;
