"use client";
import styles from "./style.module.css";

const Pagination = ({
  totalPages,
  currentPage,
  siblingCount = 1,
  onPrevPage,
  onNextPage,
  onPageChange,
}) => {
  const DOTS = "...";

  const getPageNumbers = () => {
    const totalPageNumbers = siblingCount + 5;

    if (totalPageNumbers >= totalPages) {
      return Array.from({ length: totalPages }, (_, i) => i + 1);
    }

    const leftSiblingIndex = Math.max(currentPage - siblingCount, 1);
    const rightSiblingIndex = Math.min(currentPage + siblingCount, totalPages);

    const shouldShowLeftDots = leftSiblingIndex > 2;
    const shouldShowRightDots = rightSiblingIndex < totalPages - 1;

    const firstPageIndex = 1;
    const lastPageIndex = totalPages;

    if (!shouldShowLeftDots && shouldShowRightDots) {
      let leftItemCount = 3 + 2 * siblingCount;
      let leftRange = Array.from({ length: leftItemCount }, (_, i) => i + 1);
      return [...leftRange, DOTS, totalPages];
    }

    if (shouldShowLeftDots && !shouldShowRightDots) {
      let rightItemCount = 3 + 2 * siblingCount;
      let rightRange = Array.from(
        { length: rightItemCount },
        (_, i) => totalPages - rightItemCount + 1 + i
      );
      return [firstPageIndex, DOTS, ...rightRange];
    }

    if (shouldShowLeftDots && shouldShowRightDots) {
      let middleRange = Array.from(
        { length: rightSiblingIndex - leftSiblingIndex + 1 },
        (_, i) => leftSiblingIndex + i
      );
      return [firstPageIndex, DOTS, ...middleRange, DOTS, lastPageIndex];
    }
  };

  const pageNumbers = getPageNumbers();

  if (totalPages <= 1) return null;

  return (
    <div className={styles.paginationContainer}>
      <button className={styles.pageButton} onClick={onPrevPage}>
        ◀
      </button>

      {pageNumbers.map((page, idx) => {
        const isDots = page === DOTS;
        return isDots ? (
          <span key={idx} className={styles.dots}>
            {DOTS}
          </span>
        ) : (
          <button
            key={idx}
            className={`${styles.pageButton} ${
              page === currentPage ? styles.active : ""
            }`}
            onClick={() => onPageChange?.(page)}
          >
            {page}
          </button>
        );
      })}

      <button className={styles.pageButton} onClick={onNextPage}>
        ▶
      </button>
    </div>
  );
};

export default Pagination;
