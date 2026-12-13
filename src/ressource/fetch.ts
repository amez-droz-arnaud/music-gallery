import { supabase } from "./supabase"
import { Track } from "../models/Track"


export async function getAlbum(): Promise<Record<string, any>[] | null> {
    const { data, error } = await supabase.from("v_album").select()
    if (error) {
        console.log(`Erreur lors du fetch : ${error}`)
        return null
    }
    console.log(data)
    return data
}


export async function getTrack(album_uuid: string): Promise<Track[]> {
    const { data } = await supabase.rpc('get_track_from_album', {"p_album_uuid" : album_uuid})
    const tracks = data.map((d:Record<string, any>) => new Track(d))
    return tracks
}