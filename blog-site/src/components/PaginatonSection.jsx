"use client"
import React, {useState} from 'react'
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import {
    Pagination,
    PaginationContent,
    PaginationEllipsis,
    PaginationItem,
    PaginationLink,
    PaginationNext,
    PaginationPrevious,
  } from "@/components/ui/pagination"

export default function PaginationSection({maxPage}){
  const pathname = usePathname();
  const {replace} = useRouter();
  const searchParams = useSearchParams();
  const [pageNum, setPageNum] = useState(0);

  const numberOfItems = 4;

  const nextPage = () => {
    if (pageNum + numberOfItems > maxPage) return;
    setPageNum((prev) => prev + numberOfItems);
    const params = new URLSearchParams(searchParams);
    params.set('page', (pageNum + numberOfItems).toString());
    replace(`${pathname}?${params}`);
    
  };
  
  const previousPage = () => {
    if (pageNum < numberOfItems) return;
    setPageNum(prev => prev - numberOfItems)
    const params = new URLSearchParams(searchParams);
    params.set('page', (pageNum - numberOfItems).toString());
    replace(`${pathname}?${params}`);

  }

  return(
    <Pagination>
      <PaginationContent>
        <PaginationItem>
          <PaginationPrevious 
          aria-disabled={pageNum === 0}
          onClick={previousPage} />
        </PaginationItem>
        <PaginationItem>
          <PaginationLink>{pageNum/numberOfItems + 1}</PaginationLink>
        </PaginationItem>
        <PaginationItem>
          <PaginationNext onClick={nextPage} />
        </PaginationItem>
      </PaginationContent>
    </Pagination>
  
  
  );

}


