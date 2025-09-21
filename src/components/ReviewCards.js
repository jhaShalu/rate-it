import {Edit} from "./Edit";
import {Button} from "./Button";
import {Fragment} from "react";

export function ReviewCards({
    reviewData,
    setIsOpen,
    setEditReview,
    setEditIndex,
    setIsReviewCardOpen,
    setReviewData
}) {
    const handleDeletingReview = (review, index) => {
        setReviewData(reviewData.filter((_, idx) => idx !== index));
        setIsReviewCardOpen(true)
    }

    const handleReviewing = () => {
        //Needs to be done!
    }

    const handleEdit = (review, index) => {
        setEditReview(review)
        setEditIndex(index)
        setIsOpen(true)
    }

    return reviewData.map((review, index) => (
        <Fragment key={index}>
            <h4>Title: {review.title}</h4>
            <h4>Description: {review.description}</h4>
            <h4>Rating: {review.rating}</h4>

            <Button type="button" title={<Edit reviewData={reviewData}/>} handler={() => handleEdit(review, index)}/>
            <Button type="button" title="Delete" handler={() => handleDeletingReview(review, index)}/>
            <Button type="button" title="View" handler={handleReviewing}/>
        </Fragment>
    ));
}
