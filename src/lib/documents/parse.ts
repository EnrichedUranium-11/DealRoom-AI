import pdfParse from "pdf-parse";

export interface ParsedPage {
  pageNumber: number;
  text: string;
}

export interface ParsedDocument {
  text: string;
  pageCount: number;
  pages: ParsedPage[];
}

export async function parsePDF(buffer: Buffer): Promise<ParsedDocument> {
  try {
    const pages: ParsedPage[] = [];
    
    // Page handler options for pdf-parse
    const options = {
      pagerender: (pageData: any) => {
        return pageData.getTextContent().then((textContent: any) => {
          let lastY, text = "";
          for (let item of textContent.items) {
            if (lastY == item.transform[5] || !lastY) {
              text += item.str;
            } else {
              text += "\n" + item.str;
            }
            lastY = item.transform[5];
          }
          pages.push({
            pageNumber: pageData.pageIndex + 1,
            text,
          });
          return text;
        });
      },
    };

    const data = await pdfParse(buffer, options);

    return {
      text: data.text,
      pageCount: data.numpages,
      pages: pages.length > 0 ? pages : [{ pageNumber: 1, text: data.text }],
    };
  } catch (error) {
    console.error("PDF Parsing failed:", error);
    // Graceful fallback for text buffers / mock PDFs
    const text = buffer.toString("utf-8");
    return {
      text,
      pageCount: 1,
      pages: [{ pageNumber: 1, text }],
    };
  }
}
