import React, { useState } from "react";
import { motion } from "framer-motion";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  Table,
  TableHeader,
  TableRow,
  TableHead,
  TableBody,
  TableCell,
} from "@/components/ui/table";
// import FileUpload from "../FileUpload/FileUpload";
import { Checkbox } from "@/components/ui/checkbox";
import { useNavigate } from "react-router";

const fadeInUp = {
  initial: { opacity: 0, y: 10 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: 10 },
  transition: { duration: 0.4, ease: "easeOut" },
};

const ShadCNTable = ({
  headers = [],
  data = [],
  keyMapping = {},
  onCheckboxChange,
  onRadioChange,
  onFileUpload,
  onInputChange,
  onSelectAllChange,
  customCellRenderer = {},
  columnStyles = {},
  pagination = false,
  rowsPerPage = 5,
}) => {
  const navigate = useNavigate();
  const [currentPage, setCurrentPage] = useState(1);
  const isAllChecked = data.length > 0 && data.every((row) => !!row.checked);
  const totalPages = Math.ceil(data.length / rowsPerPage);
  const paginatedData = pagination
    ? data.slice((currentPage - 1) * rowsPerPage, currentPage * rowsPerPage)
    : data;

  const handlePageChange = (newPage) => {
    if (newPage >= 1 && newPage <= totalPages) setCurrentPage(newPage);
  };

  return (
    <motion.div
      initial="initial"
      animate="animate"
      exit="exit"
      variants={fadeInUp}
      className="rounded-lg border border-indigo-200 bg-white/80 backdrop-blur-md shadow-lg"
    >
      <ScrollArea className="max-h-130 rounded-lg p-2">
        <Table className="min-w-full">
          <TableHeader >
            <TableRow>
              {headers.map((header, idx) => {
                const key = keyMapping[header];
                if (key === "checked") {
                  return (
                    <TableHead key={idx} >
                      <Checkbox
                        checked={isAllChecked}
                        onCheckedChange={(checked) =>
                          onSelectAllChange && onSelectAllChange(checked)
                        }
                      />
                    </TableHead>
                  );
                }
                return (
                  <TableHead key={idx} style={columnStyles[header] || {}} className="font-bold text-blue-600 text-center">
                    {header}
                  </TableHead>
                );
              })}
            </TableRow>
          </TableHeader>

          <TableBody>
            {paginatedData.length > 0 ? (
              paginatedData.map((row, rowIndex) => (
                <TableRow key={rowIndex} className="hover:bg-indigo-50">
                  {headers.map((header, colIndex) => {
                    const key = keyMapping[header];

                    // Checkbox column
                    if (key === "checked") {
                      return (
                        <TableCell key={colIndex}>
                          <Checkbox
                            checked={!!row[key]}
                            onCheckedChange={(checked) =>
                              onCheckboxChange &&
                              onCheckboxChange(rowIndex, key, checked)
                            }
                          />
                        </TableCell>
                      );
                    }

                    // Radio column
                    if (key === "radio") {
                      return (
                        <TableCell key={colIndex}>
                          <input
                            type="radio"
                            name="selectedRow"
                            onChange={() => onRadioChange && onRadioChange(rowIndex)}
                          />
                        </TableCell>
                      );
                    }

                    // File upload column
                    // if (key === "file" || key === "image") {
                    //   return (
                    //     <TableCell key={colIndex}>
                    //       <FileUpload
                    //         name={`file_${rowIndex}`}
                    //         multiple={false}
                    //         accept="image/png, image/jpeg, application/pdf"
                    //         onChange={(file) => onFileUpload(rowIndex, file)}
                    //       />
                    //     </TableCell>
                    //   );
                    // }

                    // Input column
                    if (key === "input") {
                      return (
                        <TableCell key={colIndex}>
                          <input
                            type="text"
                            value={row[key] || ""}
                            onChange={(e) =>
                              onInputChange && onInputChange(rowIndex, key, e.target.value)
                            }
                            className="border border-gray-300 rounded px-2 py-1 w-full"
                          />
                        </TableCell>
                      );
                    }

                    // Link/select column
                    if (key === "link") {
                      return (
                        <TableCell key={colIndex}>
                          <button
                            className="text-indigo-600 hover:underline"
                            onClick={() => navigate(row.updateLink)}
                          >
                            {row.updateLabel || "View"}
                          </button>
                        </TableCell>
                      );
                    }

                    // Custom renderer
                    if (customCellRenderer[key]) {
                      return (
                        <TableCell key={colIndex}>
                          {customCellRenderer[key](row[key], row, rowIndex)}
                        </TableCell>
                      );
                    }

                    // Default cell
                    return (
                      <TableCell key={colIndex} style={columnStyles[header] || {}}>
                        {row[key] ?? "-"}
                      </TableCell>
                    );
                  })}
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={headers.length} className="text-center text-red-600">
                  No records found.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </ScrollArea>

      {/* Pagination */}
      {pagination && totalPages > 1 && (
        <div className="flex justify-center items-center gap-4 mt-4 mb-2">
          <button
            className="btn border border-indigo-300 rounded px-3 py-1 hover:bg-indigo-50"
            onClick={() => handlePageChange(currentPage - 1)}
            disabled={currentPage === 1}
          >
            Previous
          </button>
          <span className="text-indigo-900 font-semibold">
            Page {currentPage} of {totalPages}
          </span>
          <button
            className="btn border border-indigo-300 rounded px-3 py-1 hover:bg-indigo-50"
            onClick={() => handlePageChange(currentPage + 1)}
            disabled={currentPage === totalPages}
          >
            Next
          </button>
        </div>
      )}
    </motion.div>
  );
};

export default ShadCNTable;
