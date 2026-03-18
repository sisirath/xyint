import urllib.request
import json
import re

icons = {
    'openai': 'openai',
    'anthropic': 'anthropic',
    'gemini': 'googlegemini',
    'langchain': 'langchain',
    'pinecone': 'pinecone',
    'zapier': 'zapier',
    'make': 'make',
    'python': 'python',
    'nodejs': 'nodedotjs',
    'aws': 'amazonaws'
}

results = {}
for key, slug in icons.items():
    try:
        url = f"https://raw.githubusercontent.com/simple-icons/simple-icons/develop/icons/{slug}.svg"
        req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0'})
        with urllib.request.urlopen(req) as response:
            svg = response.read().decode('utf-8')
            match = re.search(r'<path d="([^"]+)"', svg)
            if match:
                results[key] = match.group(1)
            else:
                results[key] = 'NOT FOUND'
    except Exception as e:
        results[key] = f"ERROR: {str(e)}"

print(json.dumps(results, indent=2))
