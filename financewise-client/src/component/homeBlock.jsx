import React from 'react';

function HomeBlock({ content }) {
    return (
        <article className="bg-blue-heavy box text-White">
            <h2>Ce mois-ci : </h2>
            {content}
        </article>
    );
}

export default HomeBlock