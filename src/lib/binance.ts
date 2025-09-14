'use server';

// A simple (and not very robust) way to get announcements from Binance.
// In a real-world application, you would want a more reliable method.
const ANNOUNCEMENT_API_URL = 'https://www.binance.com/bapi/composite/v1/public/cms/article/catalog/list/query?catalogId=48&pageNo=1&pageSize=20&keyword=airdrop';

type BinanceArticle = {
    id: string;
    title: string;
};

export async function getBinanceAnnouncements(): Promise<BinanceArticle[]> {
    try {
        const response = await fetch(ANNOUNCEMENT_API_URL, {
            headers: {
                'Content-Type': 'application/json',
            },
            next: { revalidate: 3600 } // Cache for 1 hour
        });

        if (!response.ok) {
            console.error('Failed to fetch from Binance API', response.status, response.statusText);
            return [];
        }

        const data = await response.json();
        
        if (data && data.data && Array.isArray(data.data.articles)) {
             const articles: BinanceArticle[] = data.data.articles.map((article: any) => ({
                id: article.code,
                title: article.title
             }));
             return articles;
        }
        
        console.warn('Binance API did not return articles in expected format.', data);
        return [];

    } catch (error) {
        console.error('Error fetching Binance announcements:', error);
        return [];
    }
}
