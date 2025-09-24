
// import React, { useEffect, useState } from 'react'
// import { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow } from '../ui/table'
// import { Avatar, AvatarImage } from '../ui/avatar'
// import { Popover, PopoverContent, PopoverTrigger } from '../ui/popover'
// import { Edit2, MoreHorizontal } from 'lucide-react'
// import { useSelector } from 'react-redux'
// import { useNavigate } from 'react-router-dom'

// const CompaniesTable = () => {
//     const { companies, searchCompanyByText } = useSelector(store => store.company);
//     const [filterCompany, setFilterCompany] = useState(companies);
//     const navigate = useNavigate();
//     useEffect(()=>{
//         const filteredCompany = companies.length >= 0 && companies.filter((company)=>{
//             if(!searchCompanyByText){
//                 return true
//             };
//             return company?.name?.toLowerCase().includes(searchCompanyByText.toLowerCase());

//         });
//         setFilterCompany(filteredCompany);
//     },[companies,searchCompanyByText])
//     return (
//         <div>
//             <Table>
//                 <TableCaption>A list of your recent registered companies</TableCaption>
//                 <TableHeader>
//                     <TableRow>
//                         <TableHead>Logo</TableHead>
//                         <TableHead>Name</TableHead>
//                         <TableHead>Date</TableHead>
//                         <TableHead className="text-right">Action</TableHead>
//                     </TableRow>
//                 </TableHeader>
//                 <TableBody>
//                     {
//                         filterCompany?.map((company) => (
//                             <tr>
//                                 <TableCell>
//                                     <Avatar>
//                                         <AvatarImage src={company.logo}/>
//                                     </Avatar>
//                                 </TableCell>
//                                 <TableCell>{company.name}</TableCell>
//                                 <TableCell>{company.createdAt.split("T")[0]}</TableCell>
//                                 <TableCell className="text-right cursor-pointer">
//                                     <Popover>
//                                         <PopoverTrigger><MoreHorizontal /></PopoverTrigger>
//                                         <PopoverContent className="w-32">
//                                             <div onClick={()=> navigate(`/admin/companies/${company._id}`)} className='flex items-center gap-2 w-fit cursor-pointer'>
//                                                 <Edit2 className='w-4' />
//                                                 <span>Edit</span>
//                                             </div>
//                                         </PopoverContent>
//                                     </Popover>
//                                 </TableCell>
//                             </tr>

//                         ))
//                     }
//                 </TableBody>
//             </Table>
//         </div>
//     )
// }

// export default CompaniesTable

import { useEffect, useMemo, useState } from 'react';
import { useSelector } from 'react-redux';
import useGetAllCompanies from '@/hooks/useGetAllCompanies';

const CompaniesTable = () => {
    useGetAllCompanies(); // Fetch companies
    
    // Get data from Redux store
    const { companies, searchCompanyByText } = useSelector(state => state.company);
    
    // Debug logs - Add these to see what's happening
    console.log('=== DEBUGGING CompaniesTable ===');
    console.log('Raw companies from Redux:', companies);
    console.log('Type of companies:', typeof companies);
    console.log('Is companies an array?:', Array.isArray(companies));
    console.log('Search text:', searchCompanyByText);
    
    // Filter companies based on search text
    const filterCompany = useMemo(() => {
        if (!Array.isArray(companies)) {
            console.log('❌ Companies is not an array, returning empty array');
            return [];
        }
        
        if (!searchCompanyByText) {
            console.log('✅ No search filter, returning all companies:', companies.length);
            return companies;
        }
        
        const filtered = companies.filter(company => {
            const companyName = company?.name?.toLowerCase() || '';
            const searchTerm = searchCompanyByText.toLowerCase();
            return companyName.includes(searchTerm);
        });
        
        console.log('✅ Filtered companies:', filtered.length);
        return filtered;
    }, [companies, searchCompanyByText]);
    
    // Final debug before render
    console.log('Final filterCompany:', filterCompany);
    console.log('Is filterCompany an array?:', Array.isArray(filterCompany));
    console.log('filterCompany length:', filterCompany?.length);
    
    // Handle loading state
    if (!companies) {
        return <div>Loading companies...</div>;
    }
    
    // Handle empty state
    if (!Array.isArray(filterCompany) || filterCompany.length === 0) {
        return (
            <div>
                <p>No companies found</p>
                {searchCompanyByText && (
                    <p>Search term: "{searchCompanyByText}"</p>
                )}
            </div>
        );
    }
    
    return (
        <div className="companies-table">
            <h2>Companies ({filterCompany.length})</h2>
            
            {/* This is probably where your error occurs at line 76 */}
            <div className="companies-list">
                {filterCompany.map((company, index) => (
                    <div key={company._id || company.id || index} className="company-item">
                        <h3>{company.name || 'Unnamed Company'}</h3>
                        <p>{company.description || 'No description'}</p>
                        <p>Location: {company.location || 'Not specified'}</p>
                        <p>Website: {company.website || 'Not provided'}</p>
                        {/* Add other company fields as needed */}
                    </div>
                ))}
            </div>
        </div>
    );
};

export default CompaniesTable;