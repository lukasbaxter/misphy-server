import { useEffect, useState } from 'react'
import './App.css'

//<a target='_blank' href={`http://localhost:8000/static/${song[5]}`} className='search-results'>{song[0]} - {song[3]}</a>

//0 title
//3 artist
//5 path
const audioElement = new Audio()
audioElement.pause()

function App() {

  const [songs, setSongs] = useState([])
  const [playing, setPlaying] = useState(false)

  useEffect(() => { 
    audioElement.addEventListener("play", () => {
      setPlaying(!audioElement.paused) 
    }) 
    audioElement.addEventListener("pause", () => {
      setPlaying(!audioElement.paused) 
    }) 
  }, [])

  function playSong(song: string[]) {
    audioElement.pause()
    audioElement.src = `http://localhost:8000/static/${song[5]}`
    audioElement.play()
  }

  function togglePlayer() {
    if (playing) {
      audioElement.pause()
    }
    else {
      audioElement.play()
    }
  }


  return (
    <>
      <div>
        <h1 className='lukas-text'>awesome search!</h1>
      </div>
      <div>
        <input onChange={async (e) => {
          const response = await fetch(`http://localhost:8000/api/v1/search?query=${(e.currentTarget.value)}`)
          setSongs(await response.json())
          console.log(songs)
        }} type='text' />
      </div>
      <div>
        {
          songs.map(song => <p onClick={() => playSong(song)} className='search-results' key={song[5]}>{song[0]} - {song[3]}</p>)
        }
      </div>
      <div>
        <div onClick={togglePlayer} className='player-toggle' style={{ backgroundColor: playing ? 'red' : 'green' }}></div>
      </div>
    </>
  )
}

export default App


