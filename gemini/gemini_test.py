from google import genai

print('1. Initializing...')
client = genai.Client(api_key="")

print('2. Requesting...')
# This method is a 1-to-1 direct API call (uses exactly 1 quota point)
response = client.models.generate_content(
    model="gemini-3.5-flash",
    contents="Explain how AI works in a few words"
)

print('3. Done!')
print(response.text)