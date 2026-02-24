// import { useEffect, useState } from "react";
// import "./App.css";

// function App() {
//   const [hospitals, setHospitals] = useState([]);
//   const [city, setCity] = useState("");
//   const [loading, setLoading] = useState(false);

//   const fetchHospitals = async () => {
//     try {
//       setLoading(true);

//       let url = "http://localhost:8000/api/hospitals?page=1&limit=50";
//       if (city) {
//         url += `&city=${encodeURIComponent(city)}`;
//       }

//       const response = await fetch(url);
//       const result = await response.json();

//       setHospitals(result.data || []);
//     } catch (error) {
//       console.error("Fetch Error:", error);
//       setHospitals([]);
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     fetchHospitals();
//   }, []);

//   // ----------------------------
//   // Dashboard Metrics
//   // ----------------------------
//   const highRiskCount = hospitals.filter(
//     (h) => h.risk_level === "High Risk"
//   ).length;

//   const avgOccupancy =
//     hospitals.length > 0
//       ? (
//           hospitals.reduce((acc, h) => acc + h.occupancy_percentage, 0) /
//           hospitals.length
//         ).toFixed(1)
//       : 0;

//   const totalVentilators = hospitals.reduce(
//     (sum, h) => sum + (h.ventilators_available || 0),
//     0
//   );

//   const totalICUAvailable = hospitals.reduce(
//     (sum, h) => sum + (h.icu_available || 0),
//     0
//   );

//   return (
//     <div className="dashboard">

//       {/* Sidebar */}
//       <aside className="sidebar">
//         <h2 className="logo">MediPulse</h2>
//         <nav>
//           <ul>
//             <li className="active">Dashboard</li>
//             <li>City Analytics</li>
//             <li>Risk Alerts</li>
//             <li>Trends</li>
//             <li>About</li>
//           </ul>
//         </nav>
//       </aside>

//       {/* Main */}
//       <main className="main">

//         {/* Header */}
//         <div className="topbar">
//           <h1>MediPulse</h1>
//           <p>AI-Powered Hospital Capacity Intelligence</p>
//         </div>

//         {/* Controls */}
//         <div className="controls">
//           <select value={city} onChange={(e) => setCity(e.target.value)}>
//             <option value="">All Cities</option>
//             <option value="Chennai">Chennai</option>
//             <option value="Delhi">Delhi</option>
//             <option value="Mumbai">Mumbai</option>
//             <option value="Bangalore">Bangalore</option>
//             <option value="Hyderabad">Hyderabad</option>
//           </select>
//           <button onClick={fetchHospitals}>Apply Filter</button>
//         </div>

//         {/* KPI Grid */}
//         <div className="kpi-grid">
//           <div className="card">
//             <h3>Total Hospitals</h3>
//             <p>{hospitals.length}</p>
//           </div>

//           <div className="card danger">
//             <h3>High Risk Hospitals</h3>
//             <p>{highRiskCount}</p>
//           </div>

//           <div className="card info">
//             <h3>Average Occupancy</h3>
//             <p>{avgOccupancy}%</p>
//           </div>

//           <div className="card">
//             <h3>Total ICU Available</h3>
//             <p>{totalICUAvailable}</p>
//           </div>

//           <div className="card">
//             <h3>Total Ventilators</h3>
//             <p>{totalVentilators}</p>
//           </div>
//         </div>

//         {/* Table */}
//         <div className="table-wrapper">
//           {loading ? (
//             <p style={{ textAlign: "center" }}>Loading...</p>
//           ) : (
//             <table>
//               <thead>
//                 <tr>
//                   <th>Hospital</th>
//                   <th>Type</th>
//                   <th>City</th>
//                   <th>ICU</th>
//                   <th>General Beds</th>
//                   <th>Ventilators</th>
//                   <th>Oxygen</th>
//                   <th>Facilities</th>
//                   <th>Risk</th>
//                 </tr>
//               </thead>

//               <tbody>
//                 {hospitals.length === 0 ? (
//                   <tr>
//                     <td colSpan="9" style={{ textAlign: "center" }}>
//                       No hospitals found
//                     </td>
//                   </tr>
//                 ) : (
//                   hospitals.map((h) => (
//                     <tr key={h.id}>
//                       <td>{h.hospital_name}</td>
//                       <td>{h.hospital_type}</td>
//                       <td>{h.city}</td>
//                       <td>
//                         {h.icu_available}/{h.icu_total}
//                       </td>
//                       <td>{h.general_beds_available}</td>
//                       <td>{h.ventilators_available}</td>
//                       <td>{h.oxygen_units_available}</td>
//                       <td>
//                         {h.has_trauma_center && (
//                           <span className="facility">Trauma</span>
//                         )}
//                         {h.has_cardiology && (
//                           <span className="facility">Cardiology</span>
//                         )}
//                         {h.has_neurology && (
//                           <span className="facility">Neurology</span>
//                         )}
//                       </td>
//                       <td
//                         className={`risk ${h.risk_level
//                           ?.replace(" ", "")
//                           .toLowerCase()}`}
//                       >
//                         {h.risk_level}
//                       </td>
//                     </tr>
//                   ))
//                 )}
//               </tbody>
//             </table>
//           )}
//         </div>
//       </main>
//     </div>
//   );
// }

// export default App;






















// import { useEffect, useState } from "react";
// import "./App.css";

// import {
//   Chart as ChartJS,
//   CategoryScale,
//   LinearScale,
//   BarElement,
//   ArcElement,
//   Title,
//   Tooltip,
//   Legend
// } from "chart.js";

// import { Bar, Pie } from "react-chartjs-2";

// ChartJS.register(
//   CategoryScale,
//   LinearScale,
//   BarElement,
//   ArcElement,
//   Title,
//   Tooltip,
//   Legend
// );

// function App() {
//   const [hospitals, setHospitals] = useState([]);
//   const [city, setCity] = useState("");
//   const [activeMenu, setActiveMenu] = useState("Home");
//   const [sidebarOpen, setSidebarOpen] = useState(true);
//   const [loading, setLoading] = useState(false);

//   const fetchHospitals = async () => {
//     try {
//       setLoading(true);
//       let url = "http://localhost:8000/api/hospitals?page=1&limit=200";
//       if (city) url += `&city=${encodeURIComponent(city)}`;

//       const res = await fetch(url);
//       const data = await res.json();
//       setHospitals(data.data || []);
//     } catch (err) {
//       console.error(err);
//       setHospitals([]);
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     fetchHospitals();
//   }, []);

//   // ===================== METRICS =====================
//   const highRisk = hospitals.filter(h => h.risk_level === "High Risk").length;
//   const moderateRisk = hospitals.filter(h => h.risk_level === "Moderate Risk").length;
//   const lowRisk = hospitals.filter(h => h.risk_level === "Low Risk").length;

//   const avgOccupancy =
//     hospitals.length > 0
//       ? (
//           hospitals.reduce((a, h) => a + h.occupancy_percentage, 0) /
//           hospitals.length
//         ).toFixed(1)
//       : 0;

//   const totalICU = hospitals.reduce((a, h) => a + (h.icu_available || 0), 0);
//   const totalVent = hospitals.reduce((a, h) => a + (h.ventilators_available || 0), 0);

//   // ===================== CITY AGGREGATION =====================
//   const cityStats = {};
//   hospitals.forEach(h => {
//     if (!cityStats[h.city]) {
//       cityStats[h.city] = {
//         total: 0,
//         high: 0,
//         icu: 0,
//         vent: 0
//       };
//     }

//     cityStats[h.city].total += 1;
//     cityStats[h.city].icu += h.icu_available || 0;
//     cityStats[h.city].vent += h.ventilators_available || 0;

//     if (h.risk_level === "High Risk") {
//       cityStats[h.city].high += 1;
//     }
//   });

//   const cities = Object.keys(cityStats);

//   // ===================== VISUAL 1 =====================
//   const cityBarData = {
//     labels: cities,
//     datasets: [
//       {
//         label: "Total Hospitals",
//         data: cities.map(c => cityStats[c].total),
//         backgroundColor: "#3b82f6"
//       },
//       {
//         label: "High Risk",
//         data: cities.map(c => cityStats[c].high),
//         backgroundColor: "#ef4444"
//       }
//     ]
//   };

//   // ===================== VISUAL 2 =====================
//   const riskPieData = {
//     labels: ["High", "Moderate", "Low"],
//     datasets: [
//       {
//         data: [highRisk, moderateRisk, lowRisk],
//         backgroundColor: ["#ef4444", "#f59e0b", "#22c55e"]
//       }
//     ]
//   };

//   // ===================== VISUAL 3 =====================
//   const icuVentData = {
//     labels: cities,
//     datasets: [
//       {
//         label: "ICU Available",
//         data: cities.map(c => cityStats[c].icu),
//         backgroundColor: "#6366f1"
//       },
//       {
//         label: "Ventilators",
//         data: cities.map(c => cityStats[c].vent),
//         backgroundColor: "#14b8a6"
//       }
//     ]
//   };

//   // ===================== VISUAL 4 =====================
//   const occupancyData = {
//     labels: hospitals.map(h => h.hospital_name),
//     datasets: [
//       {
//         label: "Occupancy %",
//         data: hospitals.map(h => h.occupancy_percentage),
//         backgroundColor: "#f97316"
//       }
//     ]
//   };

//   const chartOptions = {
//     responsive: true,
//     scales: {
//       y: { beginAtZero: true }
//     }
//   };

//   return (
//     <div className="dashboard">

//       {/* Sidebar */}
//       <aside className={`sidebar ${sidebarOpen ? "open" : "collapsed"}`}>
//         <div className="sidebar-header">
//           {sidebarOpen && <h2>MediPulse</h2>}
//           <button onClick={() => setSidebarOpen(!sidebarOpen)}>☰</button>
//         </div>

//         {sidebarOpen && (
//           <>
//             <div className="menu-title">Dashboard</div>
//             <ul>
//               {["Home", "City Analytics"].map(item => (
//                 <li
//                   key={item}
//                   className={activeMenu === item ? "active" : ""}
//                   onClick={() => setActiveMenu(item)}
//                 >
//                   {item}
//                 </li>
//               ))}
//             </ul>
//           </>
//         )}
//       </aside>

//       {/* Main */}
//       <main className="main">

//         <div className="topbar">
//           <h1>{activeMenu}</h1>
//           <p>MediPulse: AI-Powered Hospital Capacity Intelligence</p>
//         </div>

//         {/* ================= HOME ================= */}
//         {activeMenu === "Home" && (
//           <>
//             <div className="controls">
//               <select value={city} onChange={(e) => setCity(e.target.value)}>
//                 <option value="">All Cities</option>
//                 <option value="Chennai">Chennai</option>
//                 <option value="Delhi">Delhi</option>
//                 <option value="Mumbai">Mumbai</option>
//                 <option value="Bangalore">Bangalore</option>
//                 <option value="Hyderabad">Hyderabad</option>
//               </select>
//               <button onClick={fetchHospitals}>Apply Filter</button>
//             </div>

//             <div className="kpi-grid">
//               <div className="card"><h3>Total Hospitals</h3><p>{hospitals.length}</p></div>
//               <div className="card danger"><h3>High Risk</h3><p>{highRisk}</p></div>
//               <div className="card info"><h3>Avg Occupancy</h3><p>{avgOccupancy}%</p></div>
//               <div className="card"><h3>Total ICU</h3><p>{totalICU}</p></div>
//               <div className="card"><h3>Total Ventilators</h3><p>{totalVent}</p></div>
//             </div>

//             <div className="table-wrapper">
//               {loading ? (
//                 <p>Loading...</p>
//               ) : (
//                 <table>
//                   <thead>
//                     <tr>
//                       <th>Hospital</th>
//                       <th>City</th>
//                       <th>ICU</th>
//                       <th>Ventilators</th>
//                       <th>Occupancy %</th>
//                       <th>Risk</th>
//                     </tr>
//                   </thead>
//                   <tbody>
//                     {hospitals.map(h => (
//                       <tr key={h.id}>
//                         <td>{h.hospital_name}</td>
//                         <td>{h.city}</td>
//                         <td>{h.icu_available}/{h.icu_total}</td>
//                         <td>{h.ventilators_available}</td>
//                         <td>{h.occupancy_percentage}</td>
//                         <td className={`risk ${h.risk_level.replace(" ","").toLowerCase()}`}>
//                           {h.risk_level}
//                         </td>
//                       </tr>
//                     ))}
//                   </tbody>
//                 </table>
//               )}
//             </div>
//           </>
//         )}

//         {/* ================= CITY ANALYTICS ================= */}
//         {activeMenu === "City Analytics" && (
//           <div className="visual-grid">
//             <div className="visual-card">
//               <Bar data={cityBarData} options={chartOptions} />
//             </div>
//             <div className="visual-card">
//               <Pie data={riskPieData} />
//             </div>
//             <div className="visual-card">
//               <Bar data={icuVentData} options={chartOptions} />
//             </div>
//             <div className="visual-card">
//               <Bar data={occupancyData} options={{ responsive: true, scales: { y: { max: 100 } } }} />
//             </div>
//           </div>
//         )}

//       </main>
//     </div>
//   );
// }

// export default App;

































// import { useEffect, useState } from "react";
// import "./App.css";
// import {
//   Bar,
//   Pie,
//   Line
// } from "react-chartjs-2";
// import {
//   Chart as ChartJS,
//   CategoryScale,
//   LinearScale,
//   BarElement,
//   ArcElement,
//   PointElement,
//   LineElement,
//   Tooltip,
//   Legend
// } from "chart.js";

// ChartJS.register(
//   CategoryScale,
//   LinearScale,
//   BarElement,
//   ArcElement,
//   PointElement,
//   LineElement,
//   Tooltip,
//   Legend
// );

// function App() {
//   const [page, setPage] = useState("Home");
//   const [collapsed, setCollapsed] = useState(false);
//   const [hospitals, setHospitals] = useState([]);
//   const [city, setCity] = useState("");
//   const [selectedHospital, setSelectedHospital] = useState("");
//   const [prediction, setPrediction] = useState("");

//   useEffect(() => {
//     fetchHospitals();
//   }, []);

//   const fetchHospitals = async () => {
//     let url = "http://localhost:8000/api/hospitals?page=1&limit=500";
//     if (city) url += `&city=${city}`;

//     const res = await fetch(url);
//     const data = await res.json();
//     setHospitals(data.data || []);
//   };

//   const highRisk = hospitals.filter(h => h.risk_level === "High Risk").length;
//   const avgOccupancy =
//     hospitals.length > 0
//       ? (
//           hospitals.reduce((a, b) => a + b.occupancy_percentage, 0) /
//           hospitals.length
//         ).toFixed(1)
//       : 0;

//   const totalICU = hospitals.reduce((s, h) => s + h.icu_available, 0);
//   const totalVent = hospitals.reduce((s, h) => s + h.ventilators_available, 0);

//   const cities = [...new Set(hospitals.map(h => h.city))];

//   const cityBarData = {
//     labels: cities,
//     datasets: [
//       {
//         label: "Total Hospitals",
//         data: cities.map(c => hospitals.filter(h => h.city === c).length),
//         backgroundColor: "#3b82f6"
//       },
//       {
//         label: "High Risk",
//         data: cities.map(
//           c =>
//             hospitals.filter(
//               h => h.city === c && h.risk_level === "High Risk"
//             ).length
//         ),
//         backgroundColor: "#ef4444"
//       }
//     ]
//   };

//   const riskPieData = {
//     labels: ["High", "Moderate", "Low"],
//     datasets: [
//       {
//         data: [
//           hospitals.filter(h => h.risk_level === "High Risk").length,
//           hospitals.filter(h => h.risk_level === "Moderate Risk").length,
//           hospitals.filter(h => h.risk_level === "Low Risk").length
//         ],
//         backgroundColor: ["#ef4444", "#f59e0b", "#22c55e"]
//       }
//     ]
//   };

//   const typeStats = {};
//   hospitals.forEach(h => {
//     typeStats[h.hospital_type] =
//       (typeStats[h.hospital_type] || 0) + 1;
//   });

//   const typePieData = {
//     labels: Object.keys(typeStats),
//     datasets: [
//       {
//         data: Object.values(typeStats),
//         backgroundColor: ["#6366f1", "#14b8a6", "#f97316"]
//       }
//     ]
//   };

//   const occupancyLineData = {
//     labels: hospitals.slice(0, 15).map(h => h.hospital_name),
//     datasets: [
//       {
//         label: "Occupancy %",
//         data: hospitals
//           .slice(0, 15)
//           .map(h => h.occupancy_percentage),
//         borderColor: "#3b82f6",
//         tension: 0.3
//       }
//     ]
//   };

//   const runPrediction = async () => {
//   const hospital = hospitals.find(
//     h => h.id === parseInt(selectedHospital)
//   );

//   if (!hospital) return;

//   const response = await fetch("http://localhost:8000/api/predict", {
//     method: "POST",
//     headers: { "Content-Type": "application/json" },
//     body: JSON.stringify({
//       icu_total: hospital.icu_total,
//       icu_available: hospital.icu_available,
//       general_beds: hospital.general_beds_available,
//       ventilators: hospital.ventilators_available,
//       oxygen: hospital.oxygen_units_available
//     })
//   });

//   const result = await response.json();

//   setPrediction(
//     `${result.predicted_risk} (Confidence: ${result.confidence}%)`
//   );
// };

//   return (
//     <div className="dashboard">
//       <aside className={`sidebar ${collapsed ? "collapsed" : ""}`}>
//         <div className="sidebar-header">
//           <h2>MediPulse</h2>
//           <button onClick={() => setCollapsed(!collapsed)}>☰</button>
//         </div>

//         <div className="menu-title">Dashboard</div>

//         <ul>
//           <li onClick={() => setPage("Home")}>Home</li>
//           <li onClick={() => setPage("City")}>City Analytics</li>
//           <li onClick={() => setPage("Risk")}>Risk Alerts</li>
//           <li onClick={() => setPage("Trends")}>Trends</li>
//           <li onClick={() => setPage("About")}>About</li>
//         </ul>
//       </aside>

//       <main className="main">
//         {/* HOME */}
//         {page === "Home" && (
//           <>
//             <div className="page-header">
//               <h1>Home</h1>
//               <p>AI-Powered Hospital Capacity Intelligence</p>
//             </div>

//             <div className="kpi-grid">
//               <div className="card"><h3>Total Hospitals</h3><p>{hospitals.length}</p></div>
//               <div className="card danger"><h3>High Risk</h3><p>{highRisk}</p></div>
//               <div className="card info"><h3>Avg Occupancy</h3><p>{avgOccupancy}%</p></div>
//               <div className="card"><h3>Total ICU</h3><p>{totalICU}</p></div>
//               <div className="card"><h3>Total Ventilators</h3><p>{totalVent}</p></div>
//             </div>

//             <div className="table-wrapper">
//               <table>
//                 <thead>
//                   <tr>
//                     <th>Hospital</th>
//                     <th>Type</th>
//                     <th>City</th>
//                     <th>ICU</th>
//                     <th>General Beds</th>
//                     <th>Ventilators</th>
//                     <th>Oxygen</th>
//                     <th>Facilities</th>
//                     <th>Risk</th>
//                   </tr>
//                 </thead>
//                 <tbody>
//                   {hospitals.map(h => (
//                     <tr key={h.id}>
//                       <td>{h.hospital_name}</td>
//                       <td>{h.hospital_type}</td>
//                       <td>{h.city}</td>
//                       <td>{h.icu_available}/{h.icu_total}</td>
//                       <td>{h.general_beds_available}</td>
//                       <td>{h.ventilators_available}</td>
//                       <td>{h.oxygen_units_available}</td>
//                       <td className="facility-cell">
//                         {h.has_cardiology && <span className="facility-btn">Cardiology</span>}
//                         {h.has_trauma_center && <span className="facility-btn">Trauma</span>}
//                         {h.has_neurology && <span className="facility-btn">Neurology</span>}
//                       </td>
//                       <td className={`risk ${h.risk_level.replace(" ","").toLowerCase()}`}>
//                         {h.risk_level}
//                       </td>
//                     </tr>
//                   ))}
//                 </tbody>
//               </table>
//             </div>
//           </>
//         )}

//         {/* CITY ANALYTICS */}
//         {page === "City" && (
//           <>
//             <div className="page-header">
//               <h1>City Analytics</h1>
//               <p>Multi-dimensional hospital resource insights</p>
//             </div>

//             <div className="visual-grid">
//               <div className="visual-card">
//                 <h3>Hospital Distribution by City</h3>
//                 <Bar data={cityBarData} />
//               </div>

//               <div className="visual-card">
//                 <h3>Risk Level Distribution</h3>
//                 <Pie data={riskPieData} />
//               </div>

//               <div className="visual-card">
//                 <h3>Hospital Type Distribution</h3>
//                 <Pie data={typePieData} />
//               </div>

//               <div className="visual-card">
//                 <h3>Occupancy Trend</h3>
//                 <Line data={occupancyLineData} />
//               </div>
//             </div>
//           </>
//         )}

//         {/* RISK ALERTS */}
//         {page === "Risk" && (
//           <>
//             <div className="page-header">
//               <h1>Risk Alerts</h1>
//               <p>Hospitals under critical ICU pressure</p>
//             </div>

//             <div className="alerts-grid">
//               {hospitals
//                 .filter(h => h.risk_level === "High Risk")
//                 .map(h => (
//                   <div key={h.id} className="alert-card">
//                     <h3>{h.hospital_name}</h3>
//                     <p>{h.city}</p>
//                     <span className="alert-tag">ICU Critical</span>
//                   </div>
//                 ))}
//             </div>
//           </>
//         )}

//         {/* TRENDS */}
//         {page === "Trends" && (
//           <>
//             <div className="page-header">
//               <h1>AI Prediction Engine</h1>
//               <p>Simulated ICU shortage forecasting model</p>
//             </div>

//             <div className="prediction-box">
//               <select
//                 value={selectedHospital}
//                 onChange={(e) => setSelectedHospital(e.target.value)}
//               >
//                 <option value="">Select Hospital</option>
//                 {hospitals.map(h => (
//                   <option key={h.id} value={h.id}>
//                     {h.hospital_name}
//                   </option>
//                 ))}
//               </select>

//               <button onClick={runPrediction}>Run Prediction</button>

//               {prediction && (
//                 <div className="prediction-result">
//                   {prediction}
//                 </div>
//               )}
//             </div>
//           </>
//         )}

//         {/* ABOUT */}
//         {page === "About" && (
//           <>
//             <div className="page-header">
//               <h1>About MediPulse</h1>
//             </div>

//             <div className="about-card">
//               <h3>Vision</h3>
//               <p>
//                 MediPulse enables intelligent healthcare resource monitoring
//                 through real-time analytics and predictive modeling.
//               </p>

//               <h3>Core Capabilities</h3>
//               <ul>
//                 <li>Real-time ICU & ventilator tracking</li>
//                 <li>City-level risk analytics</li>
//                 <li>Speciality & hospital-type distribution insights</li>
//                 <li>Predictive ICU shortage simulation</li>
//               </ul>

//               <h3>Technology Stack</h3>
//               <p>
//                 React.js, FastAPI, SQLAlchemy, Chart.js and AI-driven risk modeling.
//               </p>
//             </div>
//           </>
//         )}
//       </main>
//     </div>
//   );
// }

// export default App;











import { useEffect, useState } from "react";
import "./App.css";
import { Bar, Pie, Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  PointElement,
  LineElement,
  Tooltip,
  Legend
} from "chart.js";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  PointElement,
  LineElement,
  Tooltip,
  Legend
);

function App() {
  const [page, setPage] = useState("Home");
  const [hospitals, setHospitals] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [activeAlert, setActiveAlert] = useState(null);
  const [selectedHospital, setSelectedHospital] = useState("");
  const [prediction, setPrediction] = useState(null);

  const [filters, setFilters] = useState({
    hospital: "",
    type: "",
    city: "",
    facility: "",
    risk: ""
  });

  useEffect(() => {
    fetchHospitals();
  }, []);

  const fetchHospitals = async () => {
    const res = await fetch("http://localhost:8000/api/hospitals?page=1&limit=500");
    const data = await res.json();
    setHospitals(data.data);
    setFiltered(data.data);
  };

  const applyFilters = () => {
    let result = hospitals;

    if (filters.hospital)
      result = result.filter(h =>
        h.hospital_name.toLowerCase().includes(filters.hospital.toLowerCase())
      );

    if (filters.type)
      result = result.filter(h => h.hospital_type === filters.type);

    if (filters.city)
      result = result.filter(h => h.city === filters.city);

    if (filters.risk)
      result = result.filter(h => h.risk_level === filters.risk);

    if (filters.facility) {
      result = result.filter(h => {
        if (filters.facility === "Cardiology") return h.has_cardiology;
        if (filters.facility === "Trauma") return h.has_trauma_center;
        if (filters.facility === "Neurology") return h.has_neurology;
        return true;
      });
    }

    setFiltered(result);
  };

  const cities = [...new Set(hospitals.map(h => h.city))];
  const types = [...new Set(hospitals.map(h => h.hospital_type))];

  const totalHospitals = filtered.length;
  const highRisk = filtered.filter(h => h.risk_level === "High Risk").length;
  const avgOccupancy =
    filtered.length > 0
      ? (
          filtered.reduce((a, b) => a + b.occupancy_percentage, 0) /
          filtered.length
        ).toFixed(1)
      : 0;

  const totalICU = filtered.reduce((a, b) => a + b.icu_available, 0);
  const totalVent = filtered.reduce((a, b) => a + b.ventilators_available, 0);

  /* ---------------- CITY ANALYTICS DATA ---------------- */

  const cityBar = {
    labels: cities,
    datasets: [{
      label: "Hospitals",
      data: cities.map(c => hospitals.filter(h => h.city === c).length),
      backgroundColor: "#3b82f6"
    }]
  };

  const riskPie = {
    labels: ["High","Moderate","Low"],
    datasets: [{
      data: [
        hospitals.filter(h=>h.risk_level==="High Risk").length,
        hospitals.filter(h=>h.risk_level==="Moderate Risk").length,
        hospitals.filter(h=>h.risk_level==="Low Risk").length
      ],
      backgroundColor:["#ef4444","#f59e0b","#22c55e"]
    }]
  };

  const occupancyLine = {
    labels: hospitals.slice(0,10).map(h=>h.hospital_name),
    datasets:[{
      label:"ICU Occupancy %",
      data:hospitals.slice(0,10).map(h=>h.occupancy_percentage),
      borderColor:"#0ea5e9",
      tension:0.4
    }]
  };

  const typePie = {
    labels: types,
    datasets: [{
      data: types.map(t => hospitals.filter(h=>h.hospital_type===t).length),
      backgroundColor:["#6366f1","#f97316","#14b8a6"]
    }]
  };

  /* ---------------- PREDICTION ---------------- */

  const runPrediction = async () => {
    if (!selectedHospital) return;
    const hospital = hospitals.find(h => h.id === parseInt(selectedHospital));
    if (!hospital) return;

    const response = await fetch("http://localhost:8000/api/predict", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        icu_total: hospital.icu_total,
        icu_available: hospital.icu_available,
        general_beds: hospital.general_beds_available,
        ventilators: hospital.ventilators_available,
        oxygen: hospital.oxygen_units_available
      })
    });

    const result = await response.json();
    setPrediction(result);
  };

  const riskClass = (risk) => {
    if (risk === "High Risk") return "risk-high";
    if (risk === "Moderate Risk") return "risk-moderate";
    return "risk-low";
  };

  return (
    <div className="dashboard">
      <aside className="sidebar">
        <h2>MediPulse</h2>
        <ul>
          <li onClick={()=>setPage("Home")}>Home</li>
          <li onClick={()=>setPage("City")}>City Analytics</li>
          <li onClick={()=>setPage("Risk")}>Risk Alerts</li>
          <li onClick={()=>setPage("Trends")}>Trends</li>
          <li onClick={()=>setPage("About")}>About</li>
        </ul>
      </aside>

      <main className="main">

        {/* HOME */}
        {page==="Home" && (
          <>
            <div className="page-header center">
              <h1>Home</h1>
              <p>AI-Powered Hospital Capacity Intelligence</p>
            </div>

            <div className="filter-bar">
              <input placeholder="Hospital"
                onChange={(e)=>setFilters({...filters,hospital:e.target.value})}/>
              <select onChange={(e)=>setFilters({...filters,type:e.target.value})}>
                <option value="">Type</option>
                {types.map(t=><option key={t}>{t}</option>)}
              </select>
              <select onChange={(e)=>setFilters({...filters,city:e.target.value})}>
                <option value="">City</option>
                {cities.map(c=><option key={c}>{c}</option>)}
              </select>
              <select onChange={(e)=>setFilters({...filters,facility:e.target.value})}>
                <option value="">Facility</option>
                <option>Cardiology</option>
                <option>Trauma</option>
                <option>Neurology</option>
              </select>
              <select onChange={(e)=>setFilters({...filters,risk:e.target.value})}>
                <option value="">Risk</option>
                <option>High Risk</option>
                <option>Moderate Risk</option>
                <option>Low Risk</option>
              </select>
              <button onClick={applyFilters}>Apply Filter</button>
            </div>

            <div className="kpi-grid">
              <div className="card"><h3>Total Hospitals</h3><p>{totalHospitals}</p></div>
              <div className="card danger"><h3>High Risk</h3><p>{highRisk}</p></div>
              <div className="card info"><h3>Avg Occupancy</h3><p>{avgOccupancy}%</p></div>
              <div className="card"><h3>Total ICU Available</h3><p>{totalICU}</p></div>
              <div className="card"><h3>Total Ventilators</h3><p>{totalVent}</p></div>
            </div>

            <div className="table-wrapper">
              <table>
                <thead>
                  <tr>
                    <th>Hospital</th>
                    <th>Type</th>
                    <th>City</th>
                    <th>ICU</th>
                    <th>General Beds</th>
                    <th>Ventilators</th>
                    <th>Oxygen</th>
                    <th>Facilities</th>
                    <th>Risk</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map(h=>(
                    <tr key={h.id}>
                      <td>{h.hospital_name}</td>
                      <td>{h.hospital_type}</td>
                      <td>{h.city}</td>
                      <td>{h.icu_available}/{h.icu_total}</td>
                      <td>{h.general_beds_available}</td>
                      <td>{h.ventilators_available}</td>
                      <td>{h.oxygen_units_available}</td>
                      <td>
                        {h.has_cardiology && <span className="facility-btn">Cardiology</span>}
                        {h.has_trauma_center && <span className="facility-btn">Trauma</span>}
                        {h.has_neurology && <span className="facility-btn">Neurology</span>}
                      </td>
                      <td className={riskClass(h.risk_level)}>
                        {h.risk_level}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}

        {/* CITY */}
        {page==="City" && (
          <>
            <div className="page-header center">
              <h1>City Analytics</h1>
            </div>

            <div className="visual-grid">
              <div className="visual-card">
                <h3>Hospitals by City</h3>
                <Bar data={cityBar}/>
              </div>
              <div className="visual-card">
                <h3>Risk Distribution</h3>
                <Pie data={riskPie}/>
              </div>
              <div className="visual-card">
                <h3>ICU Occupancy Trend</h3>
                <Line data={occupancyLine}/>
              </div>
              <div className="visual-card">
                <h3>Hospital Type Breakdown</h3>
                <Pie data={typePie}/>
              </div>
            </div>
          </>
        )}

        {/* RISK */}
        {page==="Risk" && (
          <>
            <div className="page-header center">
              <h1>Risk Alerts</h1>
              <p>Hospitals under critical ICU pressure</p>
            </div>

            <div className="alerts-grid">
              {hospitals.filter(h=>h.risk_level==="High Risk").map(h=>{
                const occupancy=100-(h.icu_available/h.icu_total*100);
                return(
                  <div key={h.id} className="alert-card">
                    <h3>{h.hospital_name}</h3>
                    <button onClick={()=>setActiveAlert(activeAlert===h.id?null:h.id)}>
                      ICU Critical
                    </button>
                    {activeAlert===h.id &&
                      <div className="inline-alert">
                        ICU {h.icu_available}/{h.icu_total}<br/>
                        Occupancy {occupancy.toFixed(2)}%
                      </div>}
                  </div>
                );
              })}
            </div>
          </>
        )}

        {/* TRENDS */}
        {page==="Trends" && (
          <div className="trends-container">
            <h1>AI Risk Prediction</h1>
            <div className="prediction-card">
              <select
                value={selectedHospital}
                onChange={(e)=>setSelectedHospital(e.target.value)}
              >
                <option value="">Select Hospital</option>
                {hospitals.map(h=>(
                  <option key={h.id} value={h.id}>
                    {h.hospital_name}
                  </option>
                ))}
              </select>

              <button className="predict-btn" onClick={runPrediction}>
                Run Prediction
              </button>

              {prediction &&
                <div className="prediction-result">
                  <h3>{prediction.predicted_risk}</h3>
                  <p>Confidence: {prediction.confidence}%</p>
                </div>}
            </div>
          </div>
        )}

        {/* ABOUT */}
        {page==="About" && (
          <div className="about-container">
            <h1>About MediPulse</h1>
            <div className="about-card">
              <h3>Overview</h3>
              <p>
                MediPulse is a hospital capacity analytics prototype integrating
                filtering, visualization, alerting, and predictive modeling.
              </p>

              <h3>Core Capabilities</h3>
              <ul>
                <li>Advanced multi-filter hospital search</li>
                <li>City-level analytical dashboards</li>
                <li>Automated ICU risk alert detection</li>
                <li>Machine learning–based risk prediction simulation</li>
              </ul>

              <h3>Technology Stack</h3>
              <p>
                React.js, FastAPI, SQLAlchemy, SQLite,
                Chart.js, Scikit-learn
              </p>

              <h3>Deployment Note</h3>
              <p>
                This prototype currently operates on simulated data.
                Real-world deployment would integrate live hospital APIs.
              </p>
            </div>
          </div>
        )}

      </main>
    </div>
  );
}

export default App;