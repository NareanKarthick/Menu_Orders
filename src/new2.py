import os
from langgraph.graph import StateGraph
from dotenv import load_dotenv
from typing import TypedDict
from langchain.chat_models import init_chat_model
load_dotenv()


def unavoidable(sentence,word):
    positions = []
    start = 0

    while True:
        index = sentence.find(word, start)
        if index == -1:
            break
        positions.append(index)
        start = index + 1

    after = sentence[positions[-1] + len(word):]
    print("After:", after.strip())
    answer = after.strip()
    return answer


api_token = os.getenv("HUGGINGFACEHUB_API_TOKEN")

print(api_token)

os.environ["HUGGINGFACEHUB_API_TOKEN"] = api_token

llm = init_chat_model(
    "TinyLlama/TinyLlama-1.1B-Chat-v1.0",
    model_provider="huggingface",
    temperature=0.7,
    max_tokens=1024,
)

# Define state
class ChatState(TypedDict):
    message: str
    response: str

# LLM
#llm = ChatOpenAI(model="gpt-4o-mini", temperature=0)

# Node function
def chatbot_node(state: ChatState):
    user_msg = state["message"]
    print(user_msg)
    prompt = """<|system|>
    You are a helpful annapoorana restaurant server assistant.
    </s>
    <|user|>
    {}
    </s>
    <|assistant|>""".format(user_msg)
    print(prompt)
    reply = llm.invoke(prompt)
    print(reply)
    unavoidable(reply.content,'<|assistant|>')
    return {"response": reply.content}

# Build graph
graph = StateGraph(ChatState)

graph.add_node("chatbot", chatbot_node)

# Entry & exit
graph.set_entry_point("chatbot")
graph.set_finish_point("chatbot")

app_graph = graph.compile()