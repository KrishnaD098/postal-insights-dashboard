//account/src/app/api.tsx
'use client'
import {useState, useEffect} from 'react'
import * as XLSX from 'xlsx';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';

export default function Api () {
    const [postOffices, setPostOffices] = useState([]);
    const [filteredPostOffices, setFilteredPostOffices] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedBranchType, setSelectedBranchType] = useState('');
    const [branchTypes, setBranchTypes] = useState<string[]>([]);
    const [showModal, setShowModal] = useState(false);
    const [downloadFormat, setDownloadFormat] = useState('xlsx');
    const [currentPage, setCurrentPage] = useState(1);
    const [itemsPerPage] = useState(4);

    useEffect (()=> {
        fetch('https://api.postalpincode.in/pincode/110001')
        .then(res => res.json())
        .then(data => {
            const offices = data[0].PostOffice;
            setPostOffices(offices);
            setFilteredPostOffices(offices);
            const uniqueBranchTypes = Array.from(new Set(offices.map((office: any) => office.BranchType)));
            setBranchTypes(uniqueBranchTypes as string[]);
        })
        .catch(err => console.log(err))
    }, [])

    useEffect(() => {
        let filtered = postOffices;

        if (searchTerm) {
            filtered = filtered.filter((office: any) =>
                office.Name.toLowerCase().includes(searchTerm.toLowerCase())
            );
        }

        if (selectedBranchType) {
            filtered = filtered.filter((office: any) => office.BranchType === selectedBranchType);
        }

        setFilteredPostOffices(filtered);
        setCurrentPage(1);
    }, [searchTerm, selectedBranchType, postOffices]);

    const handleDownloadClick = () => {
        setShowModal(true);
    }

    const handleModalDownload = () => {
        if (downloadFormat === 'xlsx') {
            downloadExcel();
        } else if (downloadFormat === 'pdf') {
            downloadPdf();
        }
        setShowModal(false);
    }

    const indexOfLastItem = currentPage * itemsPerPage;
    const indexOfFirstItem = indexOfLastItem - itemsPerPage;
    const currentItems = filteredPostOffices.slice(indexOfFirstItem, indexOfLastItem);

    const paginate = (pageNumber: number) => setCurrentPage(pageNumber);

    const downloadExcel = () => {
        const worksheet = XLSX.utils.json_to_sheet(filteredPostOffices);
        const workbook = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(workbook, worksheet, "Post Offices");
        XLSX.writeFile(workbook, "post_offices.xlsx");
    }

    const downloadPdf = () => {
        const doc = new jsPDF();
        autoTable(doc, {
            head: [['Name', 'Description', 'Branch Type', 'Delivery Status', 'Circle', 'District', 'Division', 'Region', 'Block', 'State', 'Country', 'Pincode']],
            body: filteredPostOffices.map((office: any) => [
                office.Name,
                office.BranchType,
                office.DeliveryStatus,
                office.Circle,
                office.District,
                office.Division,
                office.Region,
                office.Block,
                office.State,
                office.Country,
                office.Pincode
            ])
        });
        doc.save('post_offices.pdf');
    }

    return (
        <div className="p-4 bg-gradient-to-b from-slate-900 to-slate-800">
            <div className="flex justify-between items-center mb-4">
                <h1 className="text-xl font-bold">Post Office Information</h1>
                <button onClick={handleDownloadClick} className="p-2 border rounded-md bg-white text-black">Download</button>
            </div>
            <div className="flex mb-4">
                <input
                    type="text"
                    placeholder="Search by name..."
                    className="p-2 border rounded-md w-1/2"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                />
                <select
                    className="p-2 border rounded-md ml-4"
                    value={selectedBranchType}
                    onChange={(e) => setSelectedBranchType(e.target.value)}
                >
                    <option value="" className="bg-white text-black">All Branch Types</option>
                    {branchTypes.map(type => (
                        <option key={type} value={type} className="bg-white text-black">{type}</option>
                    ))}
                </select>
            </div>
            <table className="table-auto border-collapse w-full">
                <thead>
                <tr>
                    <th className="border px-4 py-2">Name</th>
                    <th className="border px-4 py-2">BranchType</th>
                    <th className="border px-4 py-2">Delivery Status</th>
                    <th className="border px-4 py-2">Circle</th>
                    <th className="border px-4 py-2">District</th>
                    <th className="border px-4 py-2">Division</th>
                    <th className="border px-4 py-2">Region</th>
                    <th className="border px-4 py-2">Block</th>
                    <th className="border px-4 py-2">State</th>
                    <th className="border px-4 py-2">Country</th>
                    <th className="border px-4 py-2">Pincode</th>
                </tr>
                </thead>
                <tbody>
                {currentItems.map((office: any) => (
                    <tr key={office.Name}>
                        <td className="border px-4 py-2">{office.Name}</td>
                        <td className="border px-4 py-2">{office.BranchType}</td>
                        <td className="border px-4 py-2">{office.DeliveryStatus}</td>
                        <td className="border px-4 py-2">{office.Circle}</td>
                        <td className="border px-4 py-2">{office.District}</td>
                        <td className="border px-4 py-2">{office.Division}</td>
                        <td className="border px-4 py-2">{office.Region}</td>
                        <td className="border px-4 py-2">{office.Block}</td>
                        <td className="border px-4 py-2">{office.State}</td>
                        <td className="border px-4 py-2">{office.Country}</td>
                        <td className="border px-4 py-2">{office.Pincode}</td>
                    </tr>
                ))}
                </tbody>
            </table>
            <div className="flex justify-between items-center mt-4">
                <button
                    onClick={() => paginate(currentPage - 1)}
                    disabled={currentPage === 1}
                    className="p-2 border rounded-md bg-white text-black disabled:opacity-50"
                >
                    Previous
                </button>
                <span>
                    Page {currentPage} of {Math.ceil(filteredPostOffices.length / itemsPerPage)}
                </span>
                <button
                    onClick={() => paginate(currentPage + 1)}
                    disabled={currentPage === Math.ceil(filteredPostOffices.length / itemsPerPage)}
                    className="p-2 border rounded-md bg-white text-black disabled:opacity-50"
                >
                    Next
                </button>
            </div>

            {showModal && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center">
                    <div className="p-8 rounded-md">
                        <h2 className="text-lg font-bold mb-4">Select Download Format</h2>
                        <div className="flex items-center mb-4">
                            <input
                                type="radio"
                                id="xlsx"
                                name="format"
                                value="xlsx"
                                checked={downloadFormat === 'xlsx'}
                                onChange={(e) => setDownloadFormat(e.target.value)}
                            />
                            <label htmlFor="xlsx" className="ml-2">Excel (.xlsx)</label>
                        </div>
                        <div className="flex items-center mb-4">
                            <input
                                type="radio"
                                id="pdf"
                                name="format"
                                value="pdf"
                                checked={downloadFormat === 'pdf'}
                                onChange={(e) => setDownloadFormat(e.target.value)}
                            />
                            <label htmlFor="pdf" className="ml-2">PDF (.pdf)</label>
                        </div>
                        <div className="flex justify-end">
                            <button onClick={() => setShowModal(false)} className="p-2 border rounded-md mr-2">Cancel</button>
                            <button onClick={handleModalDownload} className="p-2 border rounded-md bg-blue-500 text-white">Download</button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}