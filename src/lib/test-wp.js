const WP_API_URL = 'http://react-a-justicia.local/wp-json/wp/v2';

async function testConnection() {
  try {
    const response = await fetch(`${WP_API_URL}/posts?per_page=3&_embed`);
    console.log('Status:', response.status);
    const data = await response.json();
    console.log('Posts:', data.length);
    if (data[0]) {
      console.log('First post:', data[0].title.rendered);
    }
  } catch (error) {
    console.error('Error:', error.message);
  }
}

testConnection();
