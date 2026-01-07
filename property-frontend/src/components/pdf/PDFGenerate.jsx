import { pdf, Font } from "@react-pdf/renderer";
import { saveAs } from "file-saver";
import NotoSansDevanagari from "@/assets/fonts/NotoSansDevanagari-Regular.ttf";

Font.register({
  family: "NotoSansDevanagari",
  src: NotoSansDevanagari,
});

const PDFGenerate = async ({ PDFComponent, data, fileName }) => {
  try {
    const blob = await pdf(<PDFComponent data={data} />).toBlob();
    saveAs(blob, fileName);
  } catch (error) {
    console.error("PDF generation error:", error);
  }
};

export default PDFGenerate;
