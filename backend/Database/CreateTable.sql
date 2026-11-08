CREATE TABLE blog (
    blog_id       INT             IDENTITY (1, 1) PRIMARY KEY,
    blog_image    VARBINARY (MAX) NOT NULL,
    blog_header   VARCHAR (MAX)   NOT NULL,
    blog_text_one VARCHAR (MAX)   NOT NULL,
    blog_text_two VARCHAR (MAX)   NOT NULL
);