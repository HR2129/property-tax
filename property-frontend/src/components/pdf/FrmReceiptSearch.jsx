import {
  Document,
  Page,
  Text,
  View,
  StyleSheet,
  Image,
  Font,
} from "@react-pdf/renderer";

const styles = StyleSheet.create({
  page: {
    padding: 20,
    fontFamily: "NotoSansDevanagari",
    fontSize: 10,
    flexDirection: "row",
    justifyContent: "space-between",
  },
  receiptContainer: {
    border: "1 solid #000",
    fontSize: 9,
    padding: 10,
    // width: "49%", // Approximately 50% for each copy
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 5,
  },
  logo: {
    height: 40,
    width: 40,
    marginRight: 10,
  },
  titleBlock: {
    flex: 1,
    textAlign: "center",
    marginRight: 10,
  },
  title: {
    fontSize: 12,
    fontWeight: "bold",
  },
  subTitle: {
    fontSize: 10,
  },
  receiptType: {
    fontSize: 10,
    width: 60,
    textAlign: "right",
  },
  departmentName: {
    fontSize: 10,
    textAlign: "center",
    marginBottom: 5,
  },
  line: {
    marginVertical: 4,
    borderBottom: "1 solid #000",
  },
  detailRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 2,
  },
  detailText: {
    fontSize: 9,
  },
  tableHeader: {
    flexDirection: "row",
    borderTop: "1 solid #000",
    borderLeft: "1 solid #000",
    borderRight: "1 solid #000",
    fontWeight: "bold",
  },
  tableRow: {
    flexDirection: "row",
    borderLeft: "1 solid #000",
    borderRight: "1 solid #000",
    borderBottom: "1 solid #000",
  },
  colDetail: {
    flex: 2,
    padding: 4,
    fontSize: 9,
    textAlign: "left",
    borderRight: "1 solid #000",
  },
  colLekhashirsh: {
    flex: 1.5,
    padding: 4,
    fontSize: 9,
    textAlign: "center",
    borderRight: "1 solid #000",
  },
  colAmount: {
    flex: 1,
    padding: 4,
    fontSize: 9,
    textAlign: "right",
    borderRight: "1 solid #000",
  },
  totalAmountRow: {
    flexDirection: "row",
    borderLeft: "1 solid #000",
    borderRight: "1 solid #000",
    borderBottom: "1 solid #000",
  },
  totalLabelCol: {
    flex: 3.5,
    padding: 4,
    fontSize: 9,
    fontWeight: "bold",
    textAlign: "left",
    borderRight: "1 solid #000",
  },
  totalValueCol: {
    flex: 1,
    padding: 4,
    fontSize: 9,
    fontWeight: "bold",
    textAlign: "right",
    borderRight: "1 solid #000",
  },
  footerDetailsBlock: {
    marginTop: 5,
    marginBottom: 15,
  },
  clerkInfo: {
    fontSize: 6,
    textAlign: "left",
  },
  signatureBlock: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-end",
  },
  sealBox: {
    width: 70,
    height: 70,
    // border: "1 solid #000",
    justifyContent: "center",
    alignItems: "center",
  },

  sealText: {
    fontSize: 9,
    textAlign: "center",
    fontWeight: "bold",
  },
  authorityBlock: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center"
  },
  authorityTitle: {
    fontWeight: "bold",
    fontSize: 12,
    marginBottom: 5,
  },
  authorityCompany: {
    fontWeight: "bold",
    fontSize: 12,
  },

  columnWrapper: {
    width: "48%",
    position: "relative",
  },
  topNotice: {
    fontSize: 9,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 4,
  },
});

const formatDate = (dateString) => {
  if (!dateString) return "";
  const date = new Date(dateString);
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${day}/${month}/${year}`;
};

const getFormattedDateTime = () => {
  const now = new Date();
  const day = now.toLocaleString("en-US", { weekday: "short" }).toUpperCase();
  const month = now.toLocaleString("en-US", { month: "short" }).toUpperCase();
  const date = String(now.getDate()).padStart(2, "0");
  const year = now.getFullYear();
  const time = now.toTimeString().split(" ")[0]; // HH:MM:SS
  return `${day} ${month} ${date} ${time} IST ${year}`;
};

const numberToMarathiWords = (num) => {
  if (num === 0) return "शून्य रुपये फक्त";

  const ones = [
    "", "एक", "दोन", "तीन", "चार", "पाच", "सहा", "सात", "आठ", "नऊ",
    "दहा", "अकरा", "बारा", "तेरा", "चौदा", "पंधरा", "सोळा",
    "सतरा", "अठरा", "एकोणीस"
  ];

  const tens = [
    "", "", "वीस", "तीस", "चाळीस", "पन्नास",
    "साठ", "सत्तर", "ऐंशी", "नव्वद"
  ];

  const twoDigit = (n) => {
    if (n < 20) return ones[n];
    return `${tens[Math.floor(n / 10)]} ${ones[n % 10]}`.trim();
  };

  const threeDigit = (n) => {
    let str = "";
    if (Math.floor(n / 100) > 0) {
      str += ones[Math.floor(n / 100)] + "शे ";
      n = n % 100;
    }
    if (n > 0) str += twoDigit(n);
    return str.trim();
  };

  const inWords = (n) => {
    let str = "";

    if (n >= 10000000) {
      str += inWords(Math.floor(n / 10000000)) + " कोटी ";
      n %= 10000000;
    }
    if (n >= 100000) {
      str += inWords(Math.floor(n / 100000)) + " लाख ";
      n %= 100000;
    }
    if (n >= 1000) {
      str += inWords(Math.floor(n / 1000)) + " हजार ";
      n %= 1000;
    }
    if (n > 0) {
      str += threeDigit(n);
    }
    return str.trim();
  };

  const integerPart = Math.floor(num);
  const decimalPart = Math.round((num - integerPart) * 100);

  let words = inWords(integerPart) + " रुपये";

  if (decimalPart > 0) {
    words += " " + inWords(decimalPart) + " पैसे";
  }

  return words + " फक्त";
};


const ReceiptCopy = ({ type, companyName = "", userName = "", logo, data, qr }) => {
  const totalAmount = Array.isArray(data)
    ? data.reduce((sum, item) => sum + Number(item.AMOUNT || 0), 0) : 0;
  const totalAmountInWords = numberToMarathiWords(totalAmount);
  console.log("📦 QR received in PDF:", !!qr);

  const firstDataItem = Array.isArray(data) && data.length > 0 ? data[0] : {};

  const showRuleLine = Number(firstDataItem.ULBID) === 870;
  return (

    <View style={styles.columnWrapper}>
      {/* {Number(firstDataItem.ULBID) === 870  && (
        <Text style={styles.topNotice}>
          M.M.A.C.No.2 (मनयम १२, ११०(२)११४, ११६ (२) आमण ११७(१), (२) व ३ पहस)
        </Text>
      )} */}
      {[870, 1690].includes(Number(firstDataItem.ULBID)) && (
  <Text style={styles.topNotice}>
    M.M.A.C.No.2 (नियम १२,११०(२)११४, ११६(२) आणि ११७(१),(२) व ३ पहा)
  </Text>
)}

      <View style={styles.receiptContainer}>

        {/* Header */}
        <View style={styles.header}>
          <Image src={logo} style={styles.logo} />
          <View style={styles.titleBlock}>
            <Text style={styles.title}>{companyName}</Text>
            <Text style={styles.subTitle}>सर्वसाधारण पावती</Text>
            <Text style={styles.subTitle}>
              नागरी सुविधा केंद्र
              {firstDataItem.COLLNAME
                ? ` (${firstDataItem.COLLNAME})`
                : ""}
            </Text>

          </View>
          <Text style={styles.receiptType}>{type} Copy</Text>
        </View>

        <View style={styles.line}></View>
        <Text style={styles.departmentName}>
          {firstDataItem.DEPT}
        </Text>

        {/* GST & Details */}
        <View style={styles.detailRow}>
          <Text style={styles.detailText}>
            जीएसटी क्रमांकः{firstDataItem.GSTNO || "-"}
          </Text>
          <Text style={styles.detailText}>
            अँप्लिकेन्ट जीएसटी क्रमांक:-{firstDataItem.APPLICGSTNO || "-"}
          </Text>
          <Text style={styles.detailText}></Text>
        </View>
        <View style={styles.detailRow}>
          <Text style={styles.detailText}>
            पावती क्रमांक: {firstDataItem.RCPTNO || "-"}
          </Text>
          <Text style={styles.detailText}>
            डिमांड क्रमांक: {firstDataItem.REFNO || "-"}
          </Text>
          <Text style={styles.detailText}>
            दिनांक: {formatDate(firstDataItem.RCPTDATE || new Date())}
          </Text>
        </View>

        <View style={styles.detailRow}>
          <Text style={styles.detailText}>नाव : {firstDataItem.NAME || "-"}</Text>
          <Text style={styles.detailText}>
            मोबाईल क्रमांकः {firstDataItem.MOBILENO || "-"}
          </Text>
        </View>
        <Text style={styles.detailText}>
          पत्ता : {firstDataItem.ADDRESS || "-"}
        </Text>

        <View style={styles.tableHeader}>
          <Text style={styles.colDetail}>तपशील</Text>
          <Text style={styles.colLekhashirsh}>लेखाशिर्ष</Text>
          <Text style={styles.colAmount}>रक्कम रु.</Text>
        </View>

        {Array.isArray(data) && data.length > 0 ? (
          data.map((item, index) => (
            <View style={styles.tableRow} key={index}>
              <Text style={styles.colDetail}>{item.DEMANDHEADS || ""}</Text>
              <Text style={styles.colLekhashirsh}>{item.LEKHASHIRSH || ""}</Text>
              <Text style={styles.colAmount}>
                {item.AMOUNT?.toFixed(2) || "0.00"}
              </Text>
            </View>
          ))
        ) : (
          <View style={styles.tableRow}>
            <Text style={styles.colDetail}>No data available</Text>
            <Text style={styles.colLekhashirsh}>-</Text>
            <Text style={styles.colAmount}>0.00</Text>
          </View>
        )}

        <View style={styles.totalAmountRow}>
          <Text style={styles.totalLabelCol}>एकूण रक्कम रु.</Text>
          <Text style={styles.totalValueCol}>{totalAmount.toFixed(2)}</Text>
        </View>

        <View style={styles.footerDetailsBlock}>
          <Text style={styles.detailText}>
            अक्षरी रक्कम : {totalAmountInWords}
          </Text>
          <Text style={styles.detailText}>
            शेरा :{firstDataItem.REMARK || "-"}
          </Text>
          {firstDataItem.MODEOFPAY === "Cheque" && (
            <>
              <View
                style={{
                  border: "1px solid #000",
                  padding: 6,
                  marginTop: 8,
                  marginBottom: 4,
                  display: "flex",
                  flexDirection: "row",
                  justifyContent: "space-between",
                  fontSize: 10,
                }}
              >
                <Text>Bank: {firstDataItem.BANKNAME || "-"}</Text>
                <Text>Branch: {firstDataItem.BRANCHNAME || "-"}</Text>
                <Text>Cheque No: {firstDataItem.CHEQUENO || "-"}</Text>
                <Text>Cheque Date: {formatDate(firstDataItem.CHEQUEDATE) || "-"}</Text>
              </View>
              <View
                style={{
                  paddingTop: 4,
                  marginBottom: 8,
                }}
              >
                <Text style={{ fontSize: 10, textAlign: "center" }}>
                  धनादेश वटल्यानंतरच पावती विधीग्राह्य राहील.
                </Text>
              </View>
            </>
          )}
          <Text style={styles.detailText}>
            फक्त कार्यालयासाठी 
          </Text>
        </View>

        <View style={styles.signatureBlock}>
          <Text style={styles.clerkInfo}>
            {userName} {getFormattedDateTime()}
          </Text>
          {qr && <View style={styles.sealBox}>
            <>
              <Image
                src={qr}
                style={{
                  width: 50,
                  height: 50,
                }}
              />
            </>
          </View>}

          <View style={styles.authorityBlock}>
            <Text style={styles.authorityTitle}>वसुली अधिकारी / कर्मचारी</Text>
            <Text style={styles.authorityCompany}>{companyName}</Text>
          </View>
        </View>
      </View>
    </View>
  );
};

const FrmReceiptSearch = ({ companyName = "", userName = "", logo, data, qr }) => {
  return (
    <Document>
      <Page size="Legal" orientation="landscape" style={styles.page}>


        <ReceiptCopy
          type="Office"
          companyName={companyName}
          userName={userName}
          logo={logo}
          data={data}
          qr={qr}
        />

        <ReceiptCopy
          type="Customer"
          companyName={companyName}
          userName={userName}
          logo={logo}
          data={data}
          qr={qr}
        />
      </Page>
    </Document>
  );
};

export default FrmReceiptSearch;