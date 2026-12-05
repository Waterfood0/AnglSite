import '../App.css'
import {useState} from 'react'

/*let data = {
    sender: "",
    message: "",
}; */
export function PracticePage(){
    const [inputText, state] = useState("");
    const [messages, mesState] = useState([]);
    function BuildMessage(sender, text){
        this.sender = sender;
        this.message = text;
        return {sender, text};
    }
    function InputWords(e){
        state(e.target.value);
    }
    function Send(sender){
        if(!inputText.trim()){ return; }
        let p = new BuildMessage(sender, inputText);
        mesState([...messages, p]);
        console.log(messages);
        state("")
    }
    function ChatAi(){
        return<>
            {messages.map((mesData) => <div className="message-user"><h1>{mesData.text}</h1></div>)}
        </>;
    }
    return(<>
    <div className="top-block-page-practice">
        <div className="back-button-page-practice"></div>
        <div className="chats-title-page-practice"></div>
        <div className="more-button-page-practice"></div>
    </div>


    <div className="translate-block-page-practice">
        <div className="title-translate-page-practice">
            <div className="name-title-translate-page-practice">
                <div className="icon-name-title-translate-page-practice">
                    <div></div>
                </div>
                <h1>Переводчик</h1>
            </div>
            <div className="addword-button-title-translate-page-practice">
                <div></div>
                <h1>Добавить</h1>
            </div>
        </div>
        <div className="input-translate-page-practice">
            <h1>Красивый</h1>
            <div className="speaker-input-translate-page-practice">
                <div></div>
            </div>
        </div>
        <div className="output-translate-page-practice">
            <div className="translation-output-translate-page-practice">
                <h1 className="transcription-translation-output-translate-page-practice">[eodsdk]</h1>
                <h1 className="word-translation-output-translate-page-practice">Beautiful</h1>
                <h1 className="type-translation-output-translate-page-practice">adjective</h1>
            </div>
            <div className="buttons-output-translate-page-practice">
                <div className="copy-buttons-output-translate-page-practice">
                    <div></div>
                </div>
                <div className="speaker-buttons-output-translate-page-practice">
                    <div></div>
                </div>
            </div>
        </div>
        <div className="settings-translate-page-practice">
            <div className="select-world-button-settings-translate-page-practice"></div>
            <div className="select-level-button-settings-translate-page-practice"></div>
            <div className="settings-button-settings-translate-page-practice"></div>
            <div className="speaker-button-settings-translate-page-practice"></div>
        </div>
    </div>


    <div className="chatai-block-page-practice">
        <ChatAi/>
    </div>


    <div className="input-block-page-practice">
        <div className="text-block-input-block-page-practice">
            <div className="micro-button-text-block-input-block-page-practice">
                <div></div>
            </div>
            <textarea onChange={InputWords} rows="4" cols="20" type="text" value={inputText} placeholder="Написать сообщение…" ></textarea>
        </div>
        <div onClick={() => Send("user")} className="send-button-input-block-page-practice">
            <div></div>
        </div>
    </div>
    </>);
}