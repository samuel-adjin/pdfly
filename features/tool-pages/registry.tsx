import type { ReactNode } from "react";
import type { ToolGuideContent } from "@/components/shared/tool-structured-data";
import { getTool } from "@/config/tools";
import { PASSPORT_PHOTO_GUIDE, PASSPORT_PHOTO_RELATED, PassportPhotoTool } from "@/features/image-tools/passport-photo";
import { RESIZE_IMAGE_GUIDE, RESIZE_IMAGE_RELATED, ResizeImageTool } from "@/features/image-tools/resize-image";
import { SIGNATURE_MAKER_GUIDE, SIGNATURE_MAKER_RELATED, SignatureMakerTool } from "@/features/image-tools/signature-maker";
import { INVOICE_GUIDE, INVOICE_RELATED, InvoiceGeneratorTool } from "@/features/invoice-generator";
import { LINK_TO_QR_GUIDE, LinkToQrTool } from "@/features/link-tools/link-to-qr";
import { VCARD_QR_GUIDE, VCARD_QR_RELATED, VcardQrTool } from "@/features/link-tools/vcard-qr";
import { WIFI_QR_GUIDE, WIFI_QR_RELATED, WifiQrTool } from "@/features/link-tools/wifi-qr";
import { ANNOTATE_GUIDE, AnnotateTool } from "@/features/pdf-tools/annotate";
import { COMPRESS_GUIDE, CompressTool } from "@/features/pdf-tools/compress";
import { ADD_TEXT_GUIDE, EDIT_GUIDE, EditTool } from "@/features/pdf-tools/edit";
import { FILL_SIGN_GUIDE, FillSignTool } from "@/features/pdf-tools/fill-sign";
import { JPG_TO_PDF_GUIDE, JpgToPdfTool } from "@/features/pdf-tools/jpg-to-pdf";
import { MERGE_GUIDE, MergeTool } from "@/features/pdf-tools/merge";
import { PAGE_NUMBERS_GUIDE, PageNumbersTool } from "@/features/pdf-tools/page-numbers";
import { PDF_INFO_GUIDE, PDF_INFO_RELATED, PdfInfoTool } from "@/features/pdf-tools/pdf-info";
import { PDF_TO_JPG_GUIDE, PdfToJpgTool } from "@/features/pdf-tools/pdf-to-jpg";
import { PROTECT_GUIDE, ProtectTool } from "@/features/pdf-tools/protect";
import { REDACT_GUIDE, RedactTool } from "@/features/pdf-tools/redact";
import { REMOVE_METADATA_GUIDE, RemoveMetadataTool } from "@/features/pdf-tools/remove-metadata";
import { REORDER_GUIDE, ReorderTool } from "@/features/pdf-tools/reorder";
import { ROTATE_GUIDE, RotateTool } from "@/features/pdf-tools/rotate";
import { SIGN_GUIDE, SignTool } from "@/features/pdf-tools/sign";
import { SPLIT_GUIDE, SplitTool } from "@/features/pdf-tools/split";
import { UNLOCK_GUIDE, UnlockTool } from "@/features/pdf-tools/unlock";
import { WATERMARK_GUIDE, WatermarkTool } from "@/features/pdf-tools/watermark";

/** English page text; the source for translations in ./locales. */
export type ToolPageText = {
  /** <title> and Open Graph title. */
  title: string;
  description: string;
  heading: string;
  intro: string;
  guide: ToolGuideContent;
};

export type ToolPageEntry = {
  id: string;
  path: string;
  related: readonly string[];
  render: () => ReactNode;
  en: ToolPageText;
};

function pathOf(id: string): string {
  const href = getTool(id)?.href;
  if (!href) throw new Error(`Tool ${id} has no route`);
  return href;
}

/** Every tool page offered in all languages. */
export const TOOL_PAGES: readonly ToolPageEntry[] = [
  {
    id: "merge",
    path: pathOf("merge"),
    related: ["split", "compress", "reorder", "jpg-to-pdf"],
    render: () => <MergeTool />,
    en: {
      title: "Merge PDF — combine PDF files free, in your browser",
      description: "Combine PDFs into one file in the order you choose. Free, no account, and your files never leave your device.",
      heading: "Merge PDF",
      intro: "Combine PDFs into one file, in the order you choose. Free, no account.",
      guide: MERGE_GUIDE,
    },
  },
  {
    id: "split",
    path: pathOf("split"),
    related: ["merge", "compress", "reorder", "rotate"],
    render: () => <SplitTool />,
    en: {
      title: "Split PDF — extract pages or ranges free, in your browser",
      description: "Pull pages out of a PDF, split it by ranges, or save every page as its own file. Free, no account, and your file never leaves your device.",
      heading: "Split PDF",
      intro: "Extract pages or ranges into new PDFs. Free, no account.",
      guide: SPLIT_GUIDE,
    },
  },
  {
    id: "compress",
    path: pathOf("compress"),
    related: ["merge", "split", "pdf-to-jpg", "remove-metadata"],
    render: () => <CompressTool />,
    en: {
      title: "Compress PDF — shrink a PDF for email free, in your browser",
      description: "Make a PDF smaller for email and upload forms. Choose lossless or strong compression. Free, no account, and your file never leaves your device.",
      heading: "Compress PDF",
      intro: "Shrink a PDF for email and upload. Free, no account.",
      guide: COMPRESS_GUIDE,
    },
  },
  {
    id: "rotate",
    path: pathOf("rotate"),
    related: ["merge", "split", "compress", "reorder"],
    render: () => <RotateTool />,
    en: {
      title: "Rotate PDF pages — fix sideways scans free, in your browser",
      description: "Turn single pages or a whole PDF left or right to fix sideways and upside-down scans. Free, no account, and your file never leaves your device.",
      heading: "Rotate PDF pages",
      intro: "Fix sideways scans by turning pages left or right. Free, no account.",
      guide: ROTATE_GUIDE,
    },
  },
  {
    id: "reorder",
    path: pathOf("reorder"),
    related: ["merge", "split", "rotate", "compress"],
    render: () => <ReorderTool />,
    en: {
      title: "Reorder PDF pages — drag pages into place free, in your browser",
      description: "Rearrange the pages of a PDF by dragging them into a new order, or reverse it in one click. Free, no account, and your file never leaves your device.",
      heading: "Reorder PDF pages",
      intro: "Drag pages into the order you need. Free, no account.",
      guide: REORDER_GUIDE,
    },
  },
  {
    id: "pdf-info",
    path: pathOf("pdf-info"),
    related: PDF_INFO_RELATED,
    render: () => <PdfInfoTool />,
    en: {
      title: "PDF info — count pages and see PDF properties, free",
      description: "Check how many pages a PDF has, its page sizes, PDF version, form fields, author and dates. Free, no sign-up, and your file never leaves your device.",
      heading: "PDF info",
      intro: "See a PDF’s page count, page sizes, version, form fields and metadata. Free, no account.",
      guide: PDF_INFO_GUIDE,
    },
  },
  {
    id: "pdf-to-jpg",
    path: pathOf("pdf-to-jpg"),
    related: ["jpg-to-pdf", "compress", "split", "unlock"],
    render: () => <PdfToJpgTool />,
    en: {
      title: "PDF to JPG — turn every page into an image, free",
      description: "Convert each page of a PDF into a high-quality JPG at 150 or 300 DPI. Free, no account, and your file never leaves your device.",
      heading: "PDF to JPG",
      intro: "Turn every page of a PDF into its own JPG image. Free, no account.",
      guide: PDF_TO_JPG_GUIDE,
    },
  },
  {
    id: "jpg-to-pdf",
    path: pathOf("jpg-to-pdf"),
    related: ["pdf-to-jpg", "merge", "compress", "reorder"],
    render: () => <JpgToPdfTool />,
    en: {
      title: "JPG to PDF — turn photos and scans into a PDF, free",
      description: "Combine JPG and PNG photos and scans into one PDF, in any order, with no loss of quality. Free, no account, and your images never leave your device.",
      heading: "JPG to PDF",
      intro: "Turn photos and scans into a single PDF. Free, no account.",
      guide: JPG_TO_PDF_GUIDE,
    },
  },
  {
    id: "edit",
    path: pathOf("edit"),
    related: ["add-text", "merge", "split", "compress", "rotate"],
    render: () => <EditTool />,
    en: {
      title: "Edit PDF — change text and images free, in your browser",
      description: "Retype lines of text, replace or remove images, and add new pictures to a PDF. Free, no account, and your file never leaves your device.",
      heading: "Edit PDF",
      intro: "Change text, replace or remove images, and add new ones. Free, no account.",
      guide: EDIT_GUIDE,
    },
  },
  {
    id: "add-text",
    path: pathOf("add-text"),
    related: ["edit", "merge", "split", "rotate"],
    render: () => <EditTool initialTool="add-text" choosePrompt="Choose the PDF to add text to" />,
    en: {
      title: "Add text to PDF — type anywhere on a page, free",
      description: "Click anywhere on a PDF and type. Choose the font, size and colour, then download. Free, no account, and your file never leaves your device.",
      heading: "Add text to PDF",
      intro: "Type anywhere on a page: fill in forms, label scans or add notes. Free, no account.",
      guide: ADD_TEXT_GUIDE,
    },
  },
  {
    id: "page-numbers",
    path: pathOf("page-numbers"),
    related: ["add-text", "edit", "merge", "split"],
    render: () => <PageNumbersTool />,
    en: {
      title: "Add page numbers to PDF — simple or Bates numbering, free",
      description: "Number PDF pages with “Page 1 of 9” or Bates labels like ACME000001. Choose position and page range. Free, no account, and your file never leaves your device.",
      heading: "Add page numbers to a PDF",
      intro: "Add simple or Bates page numbers in the spot you choose. Free, no account.",
      guide: PAGE_NUMBERS_GUIDE,
    },
  },
  {
    id: "watermark",
    path: pathOf("watermark"),
    related: ["page-numbers", "add-text", "protect", "merge"],
    render: () => <WatermarkTool />,
    en: {
      title: "Watermark PDF — stamp text or a logo, free",
      description: "Add a text or logo watermark to PDF pages. Set opacity, angle and a repeating pattern. Free, no account, and your file never leaves your device.",
      heading: "Watermark a PDF",
      intro: "Stamp text like “CONFIDENTIAL” or your logo across the pages. Free, no account.",
      guide: WATERMARK_GUIDE,
    },
  },
  {
    id: "annotate",
    path: pathOf("annotate"),
    related: ["edit", "add-text", "sign", "merge", "compress"],
    render: () => <AnnotateTool />,
    en: {
      title: "Annotate PDF — highlight, comment and draw, free",
      description: "Highlight text, add comments and draw on a PDF. Saved as standard annotations that open in any reader. Free, no account, and your file never leaves your device.",
      heading: "Annotate a PDF",
      intro: "Highlight text, leave comments and draw on the pages. Free, no account.",
      guide: ANNOTATE_GUIDE,
    },
  },
  {
    id: "sign",
    path: pathOf("sign"),
    related: ["fill-sign", "edit", "merge", "protect"],
    render: () => <SignTool />,
    en: {
      title: "Sign PDF — add your signature free, no account",
      description: "Type, draw or upload your signature and place it on any page of a PDF, with the date. Free, no account, and your file never leaves your device.",
      heading: "Sign a PDF",
      intro: "Add your signature and the date to any page. Free, no account.",
      guide: SIGN_GUIDE,
    },
  },
  {
    id: "fill-sign",
    path: pathOf("fill-sign"),
    related: ["sign", "edit", "add-text", "protect"],
    render: () => <FillSignTool />,
    en: {
      title: "Fill & sign PDF forms — free, no account",
      description: "Fill in PDF form fields, tick boxes and add your signature and the date. Free, no account, and your file never leaves your device.",
      heading: "Fill & sign a PDF form",
      intro: "Complete form fields, then sign and date. Free, no account.",
      guide: FILL_SIGN_GUIDE,
    },
  },
  {
    id: "protect",
    path: pathOf("protect"),
    related: ["watermark", "redact", "remove-metadata", "merge"],
    render: () => <ProtectTool />,
    en: {
      title: "Protect PDF — add a password, free",
      description: "Password-protect a PDF and optionally restrict printing, copying and editing. Free, no account, and your file never leaves your device.",
      heading: "Password-protect a PDF",
      intro: "Add a password so only the people you choose can open it. Free, no account.",
      guide: PROTECT_GUIDE,
    },
  },
  {
    id: "unlock",
    path: pathOf("unlock"),
    related: ["protect", "edit", "merge", "compress"],
    render: () => <UnlockTool />,
    en: {
      title: "Unlock PDF — remove a password, free",
      description: "Remove a known password and printing, copying or editing restrictions from a PDF. Free, no account, and your file never leaves your device.",
      heading: "Remove a PDF password",
      intro: "Enter the password you know and get a copy that opens without one. Free, no account.",
      guide: UNLOCK_GUIDE,
    },
  },
  {
    id: "redact",
    path: pathOf("redact"),
    related: ["protect", "remove-metadata", "edit", "compress"],
    render: () => <RedactTool />,
    en: {
      title: "Redact PDF — black out text for good, free",
      description: "Permanently remove names, numbers and other sensitive content from a PDF, not just cover it. Free, no account, and your file never leaves your device.",
      heading: "Redact a PDF",
      intro: "Black out text and images so they are removed from the file for good. Free, no account.",
      guide: REDACT_GUIDE,
    },
  },
  {
    id: "remove-metadata",
    path: pathOf("remove-metadata"),
    related: ["redact", "protect", "compress", "merge"],
    render: () => <RemoveMetadataTool />,
    en: {
      title: "Remove PDF metadata — strip author and history, free",
      description: "Remove the author, dates, software, XMP metadata and hidden edit history from a PDF. Free, no account, and your file never leaves your device.",
      heading: "Remove PDF metadata",
      intro: "See the author, dates and edit history hidden in your PDF, then download a clean copy. Free, no account.",
      guide: REMOVE_METADATA_GUIDE,
    },
  },
  {
    id: "link-to-qr",
    path: pathOf("link-to-qr"),
    related: ["sign", "watermark", "jpg-to-pdf", "merge"],
    render: () => <LinkToQrTool />,
    en: {
      title: "Link to QR code — free QR code generator for any URL",
      description: "Turn any link into a QR code you can download as PNG or SVG. Free, no account, codes never expire, and your link never leaves your device.",
      heading: "Link to QR code",
      intro: "Turn any link into a scannable QR code. Free, no account.",
      guide: LINK_TO_QR_GUIDE,
    },
  },
  {
    id: "wifi-qr",
    path: pathOf("wifi-qr"),
    related: WIFI_QR_RELATED,
    render: () => <WifiQrTool />,
    en: {
      title: "Wi-Fi QR code generator — share your Wi-Fi with a scan, free",
      description: "Create a QR code that connects phones to your Wi-Fi network with one scan. Works with iPhone and Android cameras. Free, and your password never leaves your device.",
      heading: "Wi-Fi QR code",
      intro: "Make a QR code guests scan to join your Wi-Fi, no typing. Free, no account.",
      guide: WIFI_QR_GUIDE,
    },
  },
  {
    id: "vcard-qr",
    path: pathOf("vcard-qr"),
    related: VCARD_QR_RELATED,
    render: () => <VcardQrTool />,
    en: {
      title: "Contact QR code generator — vCard QR for business cards, free",
      description: "Create a vCard QR code with your name, phone, email, company and website. Scanning it saves you as a contact. Free, no sign-up, nothing uploaded.",
      heading: "Contact QR code",
      intro: "Turn your contact details into a QR code people scan to save you. Free, no account.",
      guide: VCARD_QR_GUIDE,
    },
  },
  {
    id: "resize-image",
    path: pathOf("resize-image"),
    related: RESIZE_IMAGE_RELATED,
    render: () => <ResizeImageTool />,
    en: {
      title: "Resize image — reduce photo size in KB or pixels, free",
      description: "Resize JPG, PNG or WebP images to exact pixel dimensions or under a file size like 20 KB, 50 KB or 100 KB. Free, no sign-up, and your photo never leaves your device.",
      heading: "Resize image",
      intro: "Resize to exact pixels or shrink under 20 KB, 50 KB or any size you need. Free, no account.",
      guide: RESIZE_IMAGE_GUIDE,
    },
  },
  {
    id: "passport-photo",
    path: pathOf("passport-photo"),
    related: PASSPORT_PHOTO_RELATED,
    render: () => <PassportPhotoTool />,
    en: {
      title: "Passport photo maker — free passport and visa photo online",
      description: "Crop a photo to US, UK, EU, India, Canada and other passport and visa sizes, then download a digital copy and a 4 × 6 in print sheet. Free, and your photo never leaves your device.",
      heading: "Passport photo maker",
      intro: "Crop your photo to passport and visa sizes and get a print-ready 4 × 6 sheet. Free, no account.",
      guide: PASSPORT_PHOTO_GUIDE,
    },
  },
  {
    id: "signature-maker",
    path: pathOf("signature-maker"),
    related: SIGNATURE_MAKER_RELATED,
    render: () => <SignatureMakerTool />,
    en: {
      title: "Signature maker — create a signature online, free PNG",
      description: "Make a handwritten-style signature by typing or drawing, then download a transparent PNG for documents and emails. Free, no sign-up, nothing uploaded.",
      heading: "Signature maker",
      intro: "Type or draw your signature and download it as a transparent PNG. Free, no account.",
      guide: SIGNATURE_MAKER_GUIDE,
    },
  },
  {
    id: "invoice-generator",
    path: pathOf("invoice-generator"),
    related: INVOICE_RELATED,
    render: () => <InvoiceGeneratorTool />,
    en: {
      title: "Free invoice generator — make an invoice PDF online",
      description: "Create a professional invoice PDF in a minute: line items, discount, tax and 12 currencies. Free, no sign-up, no watermark, and your details are never uploaded.",
      heading: "Invoice generator",
      intro: "Fill in the details and download a clean invoice PDF. Free, no account, no watermark.",
      guide: INVOICE_GUIDE,
    },
  },
];

export function getToolPage(id: string): ToolPageEntry | undefined {
  return TOOL_PAGES.find((page) => page.id === id);
}

export function getToolPageByPath(path: string): ToolPageEntry | undefined {
  return TOOL_PAGES.find((page) => page.path === path);
}
