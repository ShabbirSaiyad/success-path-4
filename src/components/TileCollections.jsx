import {useEffect, useState} from 'react'
import Tile from './Tile';
import { db } from "../config/firebase";
import { collection, getDocs } from "firebase/firestore";

const TileCollections = () => {
  const [tiles, setTiles] = useState([]);

  useEffect(() => {
    const fetchTiles = async () => {
      const snapshot = await getDocs(collection(db, "tiles"));
      const data = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      setTiles(data);
    };

    fetchTiles();
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 px-6 py-6">
      <h1 className="text-2xl font-bold mb-6">🚀 Explore</h1>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
        {tiles.map(tile => (
          <Tile key={tile.id} tile={tile} />
        ))}
      </div>
    </div>
  );
}

export default TileCollections
