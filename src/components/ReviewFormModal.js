import {OpenReviewForm} from "./OpenReviewForm";
import {ReviewCards} from "./ReviewCards";
import React, {useState} from "react";

export const ReviewFormModal = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [isReviewCardOpen, setIsReviewCardOpen] = useState(false);
    const [reviewData, setReviewData] = useState([]);
    const [editReview, setEditReview] = useState(null);
    const [editIndex, setEditIndex] = useState(null);

    const handleOpen = () => setIsOpen(true);
    const handleClose = () => setIsOpen(false);
    const handleSavingReviews = () => {
        setIsReviewCardOpen(true);
        handleClose();
    };

    return <>
        <button onClick={handleOpen}>+ Add Reviews</button>
        {isOpen &&
            <OpenReviewForm
                handleClose={handleClose}
                handleSavingReviews={handleSavingReviews}
                setReviewData={setReviewData}
                setEditReview={setEditReview}
                setEditIndex={setEditIndex}
                editReview={editReview}
                editIndex={editIndex}
            />
        }

        {isReviewCardOpen &&
            <ReviewCards
                reviewData={reviewData}
                setIsOpen={setIsOpen}
                isOpen={isOpen}
                setEditReview={setEditReview}
                setEditIndex={setEditIndex}
                setIsReviewCardOpen={setIsReviewCardOpen}
                setReviewData={setReviewData}
            />
        }
    </>
}
