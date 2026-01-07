import React, { useEffect, useState, useCallback } from "react";
import { motion } from "framer-motion";
import axios from "axios";
import QRCode from "qrcode";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/Context/AuthContext";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { CalendarCheckIcon } from "@/components/ui/calendar-check";
import { Calendar } from "@/components/ui/calendar";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";
import {
  Popover,
  PopoverTrigger,
  PopoverContent,
} from "@/components/ui/popover";
import { format } from "date-fns";

import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";
import ShadCNTable from "@/components/ui/table/Table";
import FrmReceiptSearch from "@/components/pdf/FrmReceiptSearch";
import PDFGenerate from "@/components/pdf/PDFGenerate";

const QR_ENABLED_ULBS = [870, 1690];

const container = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { staggerChildren: 0.08 } },
};

const item = {
  hidden: { opacity: 0, y: 10 },
  show: { opacity: 1, y: 0 },
};

const DatePicker = ({ value, onChange, placeholder }) => {
  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          className="w-full h-10 justify-start text-left font-normal"
        >
          <CalendarCheckIcon className="mr-2 h-4 w-4 text-muted-foreground" />
          {value ? (
            format(value, "dd-MM-yyyy")
          ) : (
            <span className="text-muted-foreground">{placeholder}</span>
          )}
        </Button>
      </PopoverTrigger>

      <PopoverContent className="w-auto p-0" align="start">
        <Calendar
          mode="single"
          selected={value}
          onSelect={onChange}
          initialFocus
        />
      </PopoverContent>
    </Popover>
  );
};

const FrmSearchReceiptlist = () => {
  const API_BASE_URL =
    import.meta.env.VITE_API_BASE_URL || "http://localhost:5000";
  console.log("🚀 FrmSearchReceiptlist mounted");

  const { user } = useAuth();
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const ulbId = user?.ulbId;
  const userName = user?.username;
  console.log("👤 User from Auth:", user);
  console.log("🏢 ULB ID:", ulbId);
  console.log("🌐 API BASE:", API_BASE_URL);

  /* -------------------- STATE -------------------- */
  const [form, setForm] = useState({
    receiptNo: "",
    demandId: "",
    contractCode: "",
    applicantName: "",
    email: "",
    gstNo: "",
    mobile: "",
    department: "",
    service: "",
    fromDate: null,
    toDate: null,
  });

  const [deptOptions, setDeptOptions] = useState([]);
  const [serviceOptions, setServiceOptions] = useState([]);
  const [tableData, setTableData] = useState([]);
  const [logoUrl, setLogoUrl] = useState("");
  const [companyName, setCompanyName] = useState("");

  /* -------------------- LOGO -------------------- */
  const fetchLogo = useCallback(async () => {
    if (!ulbId) return;
    const res = await axios.get(`${API_BASE_URL}/textlogo/${ulbId}`);
    if (res.data?.success) {
      setLogoUrl(res.data.data.ULBLOGO);
      setCompanyName(res.data.data.ABC_MUNICIPAL_TEXT);
    }
  }, [ulbId, API_BASE_URL]);

  useEffect(() => {
    fetchLogo();
  }, [fetchLogo]);

  /* -------------------- DEPARTMENTS -------------------- */
  useEffect(() => {
    if (!ulbId) return;
    axios
      .post(`${API_BASE_URL}/getDistinctDepartmentsEng`, { ulbId })
      .then((res) => {
        if (res.data?.success) {
          setDeptOptions(
            res.data.data.map((d) => ({
              label: d.DEPT_NAME,
              value: d.DEPT_ID,
            }))
          );
        }
      });
  }, [ulbId, API_BASE_URL]);

  /* -------------------- SERVICES -------------------- */
  const fetchServicesByDept = async (deptId) => {
    const res = await axios.post(`${API_BASE_URL}/getServicesByDepartment`, {
      deptId: Number(deptId),
    });
    console.log("res fetchServicesByDept:", res);
    setServiceOptions(
      res.data?.success
        ? res.data.data.map((s) => ({
            label: s.VAR_SERV_NAME,
            value: s.NUM_SERV_ID,
          }))
        : []
    );
  };

  /* -------------------- SEARCH -------------------- */
  const handleSearch = async () => {
    setLoading(true);
    try {
      const payload = {
        receiptNo: form.receiptNo || null,
        demandId: form.demandId || null,
        vendorCode: form.contractCode || null,
        applicantName: form.applicantName || null,
        emailId: form.email || null,
        gstNo: form.gstNo || null,
        mobileNo: form.mobile || null,
        deptId: form.department || null,
        serviceId: form.service || null,
        fromDate: form.fromDate || null,
        toDate: form.toDate || null,
        ulbId,
      };

      const res = await axios.post(
        `${API_BASE_URL}/getDynamicReceiptSearch`,
        payload
      );

      setTableData(res.data?.data || []);
    } catch (err) {
      console.error(err);
      setTableData([]);
    } finally {
      setLoading(false);
    }
  };

  /* -------------------- PDF DOWNLOAD -------------------- */
  // const handleDownloadPDF = async (receiptNo, demandId) => {
  //     debugger;
  //     setLoading(true);
  //     try {
  //         const payload = {
  //             ulbId: Number(ulbId),
  //             demandid: demandId,
  //             receiptno: receiptNo,
  //         };

  //         const res = await axios.post(
  //             `${API_BASE_URL}/downloadContractorReport`,
  //             payload
  //         );

  //         if (res.data?.success && res.data.data.length > 0) {
  //             const receiptRow = res.data.data[0];
  //             let qrBase64 = null;

  //             if (QR_ENABLED_ULBS.includes(Number(receiptRow.ULBID))) {
  //                 const qrPayload = {
  //                     rcptno: receiptNo,
  //                     ulbid: receiptRow.ULBID,
  //                 };

  //                 const encoded = encodeURIComponent(JSON.stringify(qrPayload));
  //                 const qrUrl =
  //                     `${window.location.protocol}//${window.location.host}` +
  //                     `/verify-receipt?data=${encoded}`;

  //                 qrBase64 = await QRCode.toDataURL(qrUrl, {
  //                     width: 200,
  //                     margin: 1,
  //                 });
  //             }

  //             await PDFGenerate({
  //                 PDFComponent: (props) => (
  //                     <FrmReceiptSearch
  //                         {...props}
  //                         companyName={companyName}
  //                         logo={logoUrl}
  //                         userName={userName}
  //                         qr={qrBase64}
  //                     />
  //                 ),
  //                 data: res.data.data,
  //                 fileName: `${receiptNo}.pdf`,
  //             });
  //         }
  //     } catch (err) {
  //         console.error("PDF Error:", err);
  //     } finally {
  //         setLoading(false);
  //     }
  // };

  const handleDownloadPDF = async (receiptNo, demandId) => {
    setLoading(true);
    try {
      const payload = {
        ulbId: Number(ulbId),
        demandid: demandId,
        receiptno: receiptNo,
      };

      const res = await axios.post(
        `${API_BASE_URL}/downloadContractorReport`,
        payload
      );

      if (res.data?.success && res.data?.url) {
        window.open(res.data.url, "_blank");
      } else {
        console.error("PDF generation failed", res.data);
      }
    } catch (err) {
      console.error("PDF Download Error:", err);
    } finally {
      setLoading(false);
    }
  };

  /* -------------------- TABLE -------------------- */
  const headers = [
    "अनुक्रमांक",
    "पावती क्र",
    "पावती दिनांक",
    "संदर्भ क्र",
    "अर्जदाराचे नाव",
    "पत्ता",
    "ईमेल",
    "मोबाईल",
    "रक्कम",
    "देयक चे प्रकार",
    "चेक क्र.",
    "चेक दिनांक",
    "छापा",
  ];

  const keyMapping = {
    अनुक्रमांक: "SrNo",
    "पावती क्र": "ReceiptNo",
    "पावती दिनांक": "ReceiptDate",
    "संदर्भ क्र": "DemandId",
    "अर्जदाराचे नाव": "Name",
    पत्ता: "Address",
    ईमेल: "Email",
    मोबाईल: "Mobile",
    रक्कम: "Amount",
    "देयक चे प्रकार": "PaymentMode",
    "चेक क्र.": "CheckNo",
    "चेक दिनांक": "CheckDate",
    छापा: "Print",
  };

  const tableRows = tableData.map((row, index) => ({
    SrNo: index + 1,
    ReceiptNo: row.RECEIPTNO,
    ReceiptDate: row.RECEIPTDT
      ? format(new Date(row.RECEIPTDT), "dd-MM-yyyy")
      : "-",
    DemandId: row.DEMANDID,
    Name: row.APPLNAME,
    Address: row.ADDRESS || "-",
    Email: row.EMAILID || "-",
    Mobile: row.MOBILE,
    Amount: row.AMOUNT,
    PaymentMode: row.PAYMODE_NAME,
    CheckNo: row.CHQNO || "-",
    CheckDate: row.CHQDT ? format(new Date(row.CHQDT), "dd-MM-yyyy") : "-",
    Print: (
      <Button
        size="sm"
        variant="outline"
        onClick={() => handleDownloadPDF(row.RECEIPTNO, row.DEMANDID)}
      >
        Print
      </Button>
    ),
  }));

  return (
    <motion.div
      variants={container}
      initial="hidden"
      animate="show"
      className="min-h-screen bg-linear-to-br from-blue-50 to-white p-6 md:pt-32 lg:pt-20"
    >
      <Card className="max-w-7xl mx-auto border-blue-200 shadow-xl">
        <CardHeader className="bg-blue-600 text-white ">
          <CardTitle className="text-xl font-semibold">
            पावती शोधा यादी
          </CardTitle>
        </CardHeader>

        <CardContent className="p-6 space-y-6">
          <motion.div
            variants={item}
            className="grid grid-cols-1 md:grid-cols-3 gap-4"
          >
            <Input
              placeholder="पावती क्र"
              value={form.receiptNo}
              onChange={(e) => setForm({ ...form, receiptNo: e.target.value })}
            />

            <Input
              placeholder="संदर्भ क्र"
              value={form.demandId}
              onChange={(e) => setForm({ ...form, demandId: e.target.value })}
            />

            <Input
              placeholder="कंत्राटीचा कोड"
              value={form.contractCode}
              onChange={(e) =>
                setForm({ ...form, contractCode: e.target.value })
              }
            />

            <Input
              placeholder="अर्जदाराचे नाव"
              value={form.applicantName}
              onChange={(e) =>
                setForm({ ...form, applicantName: e.target.value })
              }
            />

            <Input
              placeholder="ईमेल"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
            />

            <Input
              placeholder="GST NO"
              value={form.gstNo}
              onChange={(e) => setForm({ ...form, gstNo: e.target.value })}
            />

            <Select
              onValueChange={(v) => {
                setForm({ ...form, department: v, service: "" });
                fetchServicesByDept(v);
              }}
            >
              <SelectTrigger className="w-full h-10 border border-input bg-background px-3 py-2 text-sm rounded-md cursor-pointer">
                <SelectValue placeholder="विभाग" />
              </SelectTrigger>
              <SelectContent>
                {deptOptions.map((d) => (
                  <SelectItem key={d.value} value={String(d.value)}>
                    {d.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select onValueChange={(v) => setForm({ ...form, service: v })}>
              <SelectTrigger className="w-full h-10 border border-input bg-background px-3 py-2 text-sm rounded-md cursor-pointer">
                <SelectValue placeholder="सेवा" />
              </SelectTrigger>
              <SelectContent>
                {serviceOptions.map((s) => (
                  <SelectItem key={s.value} value={String(s.value)}>
                    {s.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Input
              placeholder="मोबाईल"
              value={form.mobile}
              onChange={(e) => setForm({ ...form, mobile: e.target.value })}
            />

            <DatePicker
              placeholder="दिनांक पासून"
              value={form.fromDate}
              onChange={(date) => setForm({ ...form, fromDate: date })}
            />

            <DatePicker
              placeholder="दिनांक पर्यंत"
              value={form.toDate}
              onChange={(date) => setForm({ ...form, toDate: date })}
            />
          </motion.div>

          {/* ACTIONS */}
          <motion.div variants={item} className="flex justify-center gap-4">
            <Button onClick={handleSearch} className="bg-blue-600">
              शोधा
            </Button>
            <Button
              variant="outline"
              onClick={() => navigate("/HomePage/Dashboard")}
            >
              बंद
            </Button>
          </motion.div>

          {/* TABLE */}
          {tableRows.length > 0 && (
            <motion.div variants={item}>
              <ScrollArea className="w-full rounded-md border">
                <div className="min-w-350">
                  <ShadCNTable
                    headers={headers}
                    data={tableRows}
                    keyMapping={keyMapping}
                    pagination
                    rowsPerPage={5}
                  />
                </div>
                <ScrollBar orientation="horizontal" />
              </ScrollArea>
            </motion.div>
          )}
        </CardContent>
      </Card>
    </motion.div>
  );
};

export default FrmSearchReceiptlist;
