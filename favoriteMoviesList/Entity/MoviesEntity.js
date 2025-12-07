class Cast {
    constructor(
        id,
        movie_id,
        name,
        original_name,
        popularity,
        profile_path,
        character,
        created_at,
        updated_at
    ) {
        this.id = id;
        this.movie_id = movie_id;
        this.name = name;
        this.original_name = original_name;
        this.popularity = popularity;
        this.profile_path = profile_path;
        this.character = character;
        this.created_at = created_at;
        this.updated_at = updated_at;
    }

    get id() { return this.id; }
    set id(value) { this.id = value; }

    get movie_id() { return this.movie_id; }
    set movie_id(value) { this.movie_id = value; }

    get name() { return this.name; }
    set name(value) { this.name = value; }

    get original_name() { return this.original_name; }
    set original_name(value) { this.original_name = value; }

    get popularity() { return this.popularity; }
    set popularity(value) { this.popularity = value; }

    get profile_path() { return this.profile_path; }
    set profile_path(value) { this.profile_path = value; }

    get character() { return this.character; }
    set character(value) { this.character = value; }

    get created_at() { return this.created_at; }
    set created_at(value) { this.created_at = value; }

    get updated_at() { return this.updated_at; }
    set updated_at(value) { this.updated_at = value; }
}

class Movie {
    constructor(
        id,
        movie_id,
        original_title,
        original_language,
        overview,
        popularity,
        poster_path,
        backdrop_path,
        release_date,
        vote_average,
        vote_count,
        adult,
        created_at,
        updated_at,
        casts
    ) {
        this.id = id;
        this.movie_id = movie_id;
        this.original_title = original_title;
        this.original_language = original_language;
        this.overview = overview;
        this.popularity = popularity;
        this.poster_path = poster_path;
        this.backdrop_path = backdrop_path;
        this.release_date = release_date;
        this.vote_average = vote_average;
        this.vote_count = vote_count;
        this.adult = adult;
        this.created_at = created_at;
        this.updated_at = updated_at;
        this.casts = casts;
    }

    get id() { return this.id; }
    set id(value) { this.id = value; }

    get movie_id() { return this.movie_id; }
    set movie_id(value) { this.movie_id = value; }

    get original_title() { return this.original_title; }
    set original_title(value) { this.original_title = value; }

    get original_language() { return this.original_language; }
    set original_language(value) { this.original_language = value; }

    get overview() { return this.overview; }
    set overview(value) { this.overview = value; }

    get popularity() { return this.popularity; }
    set popularity(value) { this.popularity = value; }

    get poster_path() { return this.poster_path; }
    set poster_path(value) { this.poster_path = value; }

    get backdrop_path() { return this.backdrop_path; }
    set backdrop_path(value) { this.backdrop_path = value; }

    get release_date() { return this.release_date; }
    set release_date(value) { this.release_date = value; }

    get vote_average() { return this.vote_average; }
    set vote_average(value) { this.vote_average = value; }

    get vote_count() { return this.vote_count; }
    set vote_count(value) { this.vote_count = value; }

    get adult() { return this.adult; }
    set adult(value) { this.adult = value; }

    get created_at() { return this.created_at; }
    set created_at(value) { this.created_at = value; }

    get updated_at() { return this.updated_at; }
    set updated_at(value) { this.updated_at = value; }

    get casts() { return this.casts; }
    set casts(value) { this.casts = value; }
}

module.exports ={ Movie, Cast};
