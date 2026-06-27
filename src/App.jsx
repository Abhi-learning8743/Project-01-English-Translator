import { useState } from "react"
import axios from "axios"
import { LoaderCircle } from "lucide-react"

function App() {
  const [ textInput, setTextInput ] = useState("")
  const [ selectValue, setSelectValue ] = useState("")
  const [ result, setResult ] = useState("")
  const [ loading, setLoading ] = useState(false)

  const handleTextTranslation = async () => {
    if (!textInput.trim() || !selectValue) return;
    setLoading(true)
    try {
      const options = {
  method: 'POST',
  url: 'https://google-translator9.p.rapidapi.com/v2',
  headers: {
    'x-rapidapi-key': '23e5fc6241msh1e310e12a26ce0ap1ecf95jsn240eb9d5ae43',
    'x-rapidapi-host': 'google-translator9.p.rapidapi.com',
    'Content-Type': 'application/json'
  },
  data: {
    q: `${textInput}`,
    source: 'en',
    target: `${selectValue}`,
    format: 'text'
  }
};

const response = await axios.request(options)
setLoading(false)
console.log(response?.data?.data?.translations?.[0]?.translatedText)
setResult(response?.data?.data?.translations?.[0]?.translatedText)
    } catch (error) {
      setLoading(false)
      console.log(error?.response?.data || error.message)
    } finally {
      setLoading(false)
    }
  }

  console.log(textInput)
  console.log(selectValue)

  return (
    <div className="h-screen w-screen bg-slate-200 flex items-center justify-center">

    <div className="flex items-center justify-center flex-col gap-y-10">
      <h1 className=" text-4xl text-zinc-700 font-bold">
        English Translator
      </h1>

      <div className="flex items-center justify-center flex-col gap-y-5">
        <textarea name="input-text" className="bg-white h-30 w-[500px] border border-slate-700 
        outline-none rounded-lg text-lg px-5 py-2" onChange={(e) => setTextInput(e.target.value)}/>
        <textarea name="input-text" className="bg-white h-30 w-[500px] border border-slate-700 
        outline-none rounded-lg text-lg px-5 py-2" value={result} readOnly/>
      </div>

      <div>
        <label htmlFor="options">Translated To: </label>
        <select name="value" className="bg-white px-2 py-1 rounded-lg border border-zinc-700 
        outline-none cursor-pointer" onChange={(e) => setSelectValue(e.target.value)}>
          <option value="">Select</option>
          <option value="hi">Hindi</option>
          <option value="bn">Bengali</option>
          <option value="gu">Gujarati</option>
          <option value="kn">Kannada</option>
          <option value="ks">Kashmiri</option>
          <option value="ml">Malayalum</option>
          <option value="mi">Maori</option>
          <option value="ne">Nepali</option>
          <option value="pi">Pali</option>
          <option value="pa">Panjabi</option>
          <option value="sa">Sanskrit</option>
          <option value="sd">Sindhi</option>
          <option value="so">Somali</option>
          <option value="ta">Tamil</option>
          <option value="te">Telugu</option>
          <option value="ur">Urdu</option>
          <option value="ar">Arabic</option>
          <option value="cs">Czech</option>
          <option value="fr">French</option>
          <option value="de">German</option>
          <option value="ja">Japanese</option>
          <option value="ko">Korean</option>
          <option value="zh">Chinese</option>
          <option value="ro">Romanian</option>
          <option value="ru">Russian</option>
        </select>
      </div>
      <button className="bg-slate-700 text-slate-100 mx-auto w-[500px] py-2 rounded-lg 
      cursor-pointer flex items-center justify-center" onClick={handleTextTranslation}>
        {
          loading ? (<LoaderCircle className="animate-spin" />) : "Translate"
        }
      </button>
    </div>
    </div>
  )
}

export default App