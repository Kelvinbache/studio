'use server';

// A simple (and not very robust) way to get announcements from Binance.
// In a real-world application, you would want a more reliable method.
const ANNOUNCEMENT_API_URL = 'https://www.binance.com/bapi/composite/v1/public/cms/article/catalog/list/query?catalogId=48&pageNo=1&pageSize=20&keyword=airdrop';

export async function getBinanceAnnouncements() {
    try {
        const response = await fetch(ANNOUNCEMENT_API_URL, {
            headers: {
                'Content-Type': 'application/json',
            },
            next: { revalidate: 3600 } // Cache for 1 hour
        });

        if (!response.ok) {
            console.error('Failed to fetch from Binance API', response.status, response.statusText);
            return JSON.stringify([]);
        }

        const data = await response.json();
        
        if (data && data.data && Array.isArray(data.data.articles)) {
             const articles = data.data.articles.map((article: any) => ({
                id: article.code,
                title: article.title
             }));
             return JSON.stringify(articles);
        }
        
        console.warn('Binance API did not return articles in expected format.', data);
        return JSON.stringify([]);

    } catch (error) {
        console.error('Error fetching Binance announcements:', error);
        return JSON.stringify([]);
    }
}
