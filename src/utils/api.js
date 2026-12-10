export const fetchLocations = async (token) => {
    const response = await fetch(
        'https://safepaws.theportal.gr/api/v1/location',
        {
            method: 'GET',
            headers: {
                Authorization: `Bearer ${token}`,
                'Content-Type': 'application/json',
            },
        },
    );
    if (!response.ok) {
        throw new Error('Failed to fetch locations');
    }
    const data = await response.json();
    console.log('Fetched locations:', data);
    return data;
};
