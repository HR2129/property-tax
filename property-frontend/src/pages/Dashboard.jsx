import React, { useEffect, useState } from "react";
import { useAuth } from "@/Context/AuthContext";
import axios from "axios";
import { motion } from "framer-motion";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "@/components/ui/select";
import { Card } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import ShadCNTable from "../components/ui/table/Table";
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
  CategoryScale,
  LinearScale,
  BarElement,
} from "chart.js";

ChartJS.register(
  ArcElement,
  Tooltip,
  Legend,
  CategoryScale,
  LinearScale,
  BarElement
);
import { Pie, Bar } from "react-chartjs-2";


const amountTypes = ["Rupees", "Lakhs", "Crores"];

const fadeInUp = {
  initial: { opacity: 0, y: 10 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: 10 },
  transition: { duration: 0.5, ease: "easeOut" },
};

// Get API base URL from env
const API_BASE = import.meta.env.VITE_API_BASE_URL;

const Dashboard = () => {
  const [payModeData, setPayModeData] = useState([]);
  const [pieChartData, setPieChartData] = useState(null);
  const [amountType, setAmountType] = useState("Rupees");
  const [vasuliChartData, setVasuliChartData] = useState(null);
  const [vasuliTableData, setVasuliTableData] = useState([]);

  const { user } = useAuth();
  const ulbid = user?.ulbId;

  const formatAmount = (amount) => {
    if (!amount) return 0;
    switch (amountType) {
      case "Crores":
        return (amount / 10000000).toFixed(2);
      case "Lakhs":
        return (amount / 100000).toFixed(2);
      default:
        return amount.toFixed(2);
    }
  };

  const fetchPaymodeData = async () => {
    if (!ulbid) return;
    try {
      const { data: response } = await axios.post(`${API_BASE}/getUlbPaymodewise`, { ulbId: ulbid });
      const rawData = response?.data || [];

      const formattedData = rawData.map((row) => ({
        ...row,
        SUM_AMT: parseFloat(formatAmount(row.SUM_AMT)),
        PERCENT: parseFloat(row.PERCENT).toFixed(2),
      }));

      const totalAmt = rawData.reduce((acc, row) => acc + (row.SUM_AMT || 0), 0);
      const totalPercent = rawData.reduce((acc, row) => acc + (row.PERCENT || 0), 0);

      const totalRow = {
        PAYMODE_NAME: "एकूण",
        PERCENT: totalPercent.toFixed(2),
        SUM_AMT: parseFloat(formatAmount(totalAmt)),
      };

      setPayModeData([...formattedData, totalRow]);

      setPieChartData({
        labels: formattedData.map((item) => item.PAYMODE_NAME),
        datasets: [
          {
            label: "टक्केवारी",
            data: formattedData.map((item) => parseFloat(item.PERCENT)),
            backgroundColor: ["#1E40AF", "#FBBF24", "#EF4444", "#10B981", "#7C3AED", "#06B6D4"],
            borderColor: "#fff",
            borderWidth: 1,
          },
        ],
      });
    } catch (error) {
      console.error("Error fetching pay mode data:", error);
    }
  };

  const fetchVasuliData = async () => {
    if (!ulbid) return;
    try {
      const { data: response } = await axios.post(`${API_BASE}/getReceiptSumByUlb`, { ulbId: ulbid });
      const data = response || [];

      const labels = data.map((item) =>
        new Date(item.REC_RECEIPTDT).toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" })
      );
      const amounts = data.map((item) => item.SUM_REC_AMOUNT);

      setVasuliChartData({
        labels,
        datasets: [
          {
            label: "वसुली रक्कम",
            data: amounts,
            backgroundColor: "#1E40AF",
            borderRadius: 6,
          },
        ],
      });

      const tableData = data.map((item) => ({
        DATE: new Date(item.REC_RECEIPTDT).toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" }),
        AMOUNT: formatAmount(item.SUM_REC_AMOUNT),
      }));
      setVasuliTableData(tableData);
    } catch (error) {
      console.error("Error fetching वसुली data:", error);
    }
  };

  useEffect(() => {
    fetchPaymodeData();
    fetchVasuliData();
  }, [ulbid, amountType]);

  const paymodeHeaders = ["देयक प्रकार", "टक्केवारी", "रक्कम"];
  const paymodeKeyMapping = { "देयक प्रकार": "PAYMODE_NAME", टक्केवारी: "PERCENT", रक्कम: "SUM_AMT" };

  const vasuliHeaders = ["तारीख", "वसुली रक्कम"];
  const vasuliKeyMapping = { तारीख: "DATE", "वसुली रक्कम": "AMOUNT" };

  return (
    <div className=" bg-liear-to-tr from-indigo-50 to-white text-slate-900  md:mt-32 lg:mt-20">
      <main className="container mx-auto px-4 py-6">
        <Card className="shadow-xl border border-indigo-200 bg-white/90 backdrop-blur-md rounded-lg p-6">
          <Tabs defaultValue="pieChart" className="space-y-2">
            <TabsList className="bg-indigo-100 rounded-md max-sm:px-0 p-1 gap-3 sm:gap-5" >
              <TabsTrigger value="pieChart" className="text-indigo-800 hover:bg-indigo-200 focus:bg-indigo-300">
                रकम निहाय शिल्लक
              </TabsTrigger>
              <TabsTrigger value="recovery" className="text-indigo-800 hover:bg-indigo-200 focus:bg-indigo-300">
                वसुली
              </TabsTrigger>
              <TabsTrigger value="nextDate" className="text-indigo-800 hover:bg-indigo-200 focus:bg-indigo-300">
                वसुली टक्केवारी
              </TabsTrigger>
            </TabsList>

            {/* Amount type selector */}
            <div className="flex items-center gap-2 mt-2">
              <label className="font-semibold text-indigo-900">
                रक्कम मध्ये <span className="text-red-600">*</span> :
              </label>
              <Select value={amountType} onValueChange={(value) => setAmountType(value)} className="w-32">
                <SelectTrigger className="border-indigo-300 focus:ring-indigo-400">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {amountTypes.map((type) => (
                    <SelectItem key={type} value={type}>
                      {type}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Paymode Tab */}
            <TabsContent value="pieChart">
              <motion.div {...fadeInUp} className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-2">
                <ScrollArea className="max-h-130 rounded-lg border border-indigo-300 shadow-md p-4">
                  <ShadCNTable headers={paymodeHeaders} data={payModeData} keyMapping={paymodeKeyMapping} pagination={false} />
                </ScrollArea>
                <div className="flex justify-center items-center p-2 bg-indigo-50 rounded-lg shadow-inner">
                  {pieChartData?.labels?.length > 0 ?
                    <div className="chart-container" style={{ width: "300px", height: "300px" }}>
                      <Pie key="paymode-pie" data={pieChartData} />
                    </div>
                    :
                    <p className="text-indigo-400 text-center">No data to display</p>}
                </div>
              </motion.div>
            </TabsContent>

            {/* Vasuli Tab */}
            <TabsContent value="recovery">
              <motion.div {...fadeInUp} className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-4">
                <ScrollArea className="max-h-130 rounded-lg border border-indigo-300 shadow-md p-4">
                  <ShadCNTable headers={vasuliHeaders} data={vasuliTableData} keyMapping={vasuliKeyMapping} pagination={false} />
                </ScrollArea>
                <div className="flex justify-center items-center p-6 bg-indigo-50 rounded-lg shadow-inner">
                  {vasuliChartData ?
                    <div className="chart-container" style={{ width: "400px", height: "300px" }}>
                      <Bar key="vasuli-bar" data={vasuliChartData} />
                    </div>
                    :
                    <p className="text-indigo-400 text-center">डेटा लोड होत आहे...</p>}
                </div>
              </motion.div>
            </TabsContent>

            {/* Next Date Tab */}
            <TabsContent value="nextDate">
              <motion.div {...fadeInUp} className="mt-4">
                <label className="text-indigo-900 font-semibold mb-2 block">
                  रक्कम मध्ये <span className="text-red-600">*</span> :
                </label>
                <Select value={amountType} onValueChange={(value) => setAmountType(value)} className="w-32">
                  <SelectTrigger className="border-indigo-300 focus:ring-indigo-400">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {amountTypes.map((type) => (
                      <SelectItem key={type} value={type}>
                        {type}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </motion.div>
            </TabsContent>
          </Tabs>
        </Card>
      </main>
      {/* <div>
        <Link to='/about'>
        Hello
        </Link>
      </div> */}
    </div>
  );
};

export default Dashboard;
