import { print } from "pdf-to-printer";

export async function printDocument(file_path, printerName, copies){
    await print(file_path, {
        printer: printerName,
        copies
    })
};