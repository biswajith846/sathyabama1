import { useState } from 'react';

const Rating = () => {
    const [rating, setRating] = useState(0);

    return (
        <div>
            <h2>RATING</h2>

            {[1, 2, 3, 4, 5].map((star) => (
                <button
                    key={star}
                    onClick={() => setRating(star)}
                    style={{color: star <= rating ? 'green' : 'white'}}>*</button>
            ))}

            <p>Your Rating: {rating}/5</p>
        </div>
    );
};

export default Rating;
