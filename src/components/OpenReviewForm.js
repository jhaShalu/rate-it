import {Button} from "./Button";
import {useEffect, useState} from "react";

export const OpenReviewForm = ({
        handleClose,
        handleSavingReviews,
        setReviewData,
        setEditReview,
        setEditIndex,
        editReview,
        editIndex
    }) => {
    const [review, setReview] = useState({
        title: "",
        description: "",
        rating: 0
    });

    useEffect(() => {
        if (editReview) {
            setReview(editReview);
        } else {
            setReview({
                title: "",
                description: "",
                rating: 0
            })
        }
    }, [editReview])

    const updateReviewData = (e) => {
        const {name, value} = e.target;
        setReview((prev) => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = (event) => {
        event.preventDefault();
    }

    const handleSaveAndShowReviews = () => {
        if (editIndex !== null && editIndex !== undefined) {
            setReviewData((prev) => prev.map((item, index) => index === editIndex ? review : item));
        } else {
            setReviewData((prev) => [...prev, review]);
        }

        setEditReview(null);
        setEditIndex(null);
        handleSavingReviews();
    };

    return (<>
        <div className="reviewForm">
            <div id="header">
                <h1> Add New Review</h1>
                <button onClick={handleClose}>❌</button>
            </div>

            <form onSubmit={handleSubmit}>
                <h4> Title: </h4>
                <input placeholder="Enter Title " type="text" name="title"
                       onChange={updateReviewData} value={review.title} autoFocus required></input>
                <h4> Description: </h4>
                <input placeholder="Enter Description " type="text" name="description"
                       onChange={updateReviewData}
                       value={review.description} autoFocus required></input>
                <h4> Rating: </h4>
                <input placeholder="Enter Rating" type="number" name="rating" onChange={updateReviewData}
                       value={review.rating} autoFocus required></input>

                <Button type="button" title="cancel" handler={handleClose}/>
                <Button type="button" title="Save" handler={handleSaveAndShowReviews}/>
            </form>
        </div>
    </>);
}