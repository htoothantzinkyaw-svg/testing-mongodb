Drop table if exists ticket cascade;
Drop table if exists plane cascade;
Drop table if exists destination cascade;
Drop table if exists passenger cascade;
Drop table if exists schedule cascade;
Drop type if exists ticket_type cascade;
Drop type if exists gender_type cascade;
Drop table if exists prass_privil cascade;
Drop table if exists pilot cascade;
Drop type if exists person_type cascade;
Drop procedure if exists find_ticket cascade;
Drop function if exists check_role cascade;



--ticket type
create type ticket_type as enum('Eco','Business','First_Class');

--Gender
create type gender_type as enum('Female','Male');

--Role
create type person_type as enum ('Main','Co-P','passenger');

--plane
create table plane (
    planeid int primary key,
    model varchar not null,
    airline varchar not null,
    capacity int not null
);

--pilot
create table pilot (
	piloid int primary key,
	pilotname varchar not null,
	piltype person_type not null,
	asgpid int references plane(planeid) on delete cascade
);

--passenger
create table passenger (
    passid int PRIMARY KEY,
    pname varchar not null,
    gendert gender_type not null,
    email varchar UNIQUE,
    phone int not null
);

--desti
create table destination(
	desid int primary key,
	dep_city varchar not null,
	tran_city varchar,
	arri_city varchar not null
);

--schedule
create table schedule(
	sid int primary key,
	desSid int references destination(desid) on delete cascade,
	dep_time timestamp not null,
	arri_time timestamp not null
);

--ticket
create table ticket(
	tid int primary key,
	ptid int references passenger(passid) on delete cascade,
	planeTid int references plane(planeid),
	ttype ticket_type not null,
	seatno varchar not null,
	stid int references schedule(sid) on delete cascade
);

--insert plane data
insert into plane (planeid,model,airline,capacity)
values
(1,'A380','Seoul_Airline',100),
(2,'B747','JapanAir',200),
(3,'B400','ChinaAir',150),
(4,'A775','AmericaAir',250),
(5,'B420','UKAir',300);

Select*from plane;

--insert passenger data
insert into passenger(passid,pname,gendert,email,phone)
values
(1,'Jane Doe','Female','jane12@gmail.com',2533353),
(2,'Hugo Smith','Male','hugo34@gmail.com',9889898),
(3,'Wonyoung Jang','Female','jwy318@gmail.com',87946559),
(4,'Karina','Female','karina56@gmail.com',78798658),
(5,'Lucas Kim','Male','lucasK89@gmail.com',5669856);

Select*from passenger;

--insert pilot data
insert into pilot (piloid,pilotname,piltype,asgpid)
values
(1,'James Charles','Main',1),
(2,'Alex Peni','Co-P',1),
(3,'Zhao Yun','Main',2),
(4,'Guan Yu','Co-P',2);

Select*from pilot;

--insert destination data
insert into destination (desid,dep_city,tran_city,arri_city)
values
(1,'Seoul','Bangkok','London'),
(2,'Bangkok','Paris','New York'),
(3,'Tokyo',null,'Seoul'),
(4,'Bejing','Yangon','Bangkok'),
(5,'Yangon',null,'Seoul');

Select*from destination;

--insert schedule data
insert into schedule (sid,desSid,dep_time,arri_time) 
values
(1,1,to_timestamp('01-JUN-2025 09:00:00','DD-MON-YY:HH24:MI:SS'), to_timestamp('02-JUN-2025 02:00:00','DD-MON-YY:HH24:MI:SS')),
(2,2,to_timestamp('05-JUN-2025 07:30:00','DD-MON-YY:HH24:MI:SS'), to_timestamp('06-JUN-2025 05:30:00','DD-MON-YY:HH24:MI:SS')),
(3,3,to_timestamp('10-JUN-2025 06:30:00','DD-MON-YY:HH24:MI:SS'), to_timestamp('10-JUN-2025 09:30:00','DD-MON-YY:HH24:MI:SS')),
(4,2,to_timestamp('14-JUN-2025 08:30:00','DD-MON-YY:HH24:MI:SS'), to_timestamp('15-JUN-2025 14:30:00','DD-MON-YY:HH24:MI:SS')),
(5,4,to_timestamp('23-JUN-2025 10:00:00','DD-MON-YY:HH24:MI:SS'), to_timestamp('25-JUN-2025 01:00:00','DD-MON-YY:HH24:MI:SS')),
(6,5,to_timestamp('23-JUN-2025 10:00:00','DD-MON-YY:HH24:MI:SS'), to_timestamp('25-JUN-2025 01:00:00','DD-MON-YY:HH24:MI:SS'));

Select*from schedule;

--insert ticket data
insert into ticket (tid,ptid,planeTid,ttype,seatno,stid)
values
(1,1,2,'Business','20A',2),
(2,2,1,'Eco','22B',1),
(3,3,1,'First_Class','2J',3),
(4,4,4,'Business','20H',4),
(5,5,5,'Eco','36C',5),
(6,3,3,'First_Class','3A',1),
(7,1,4,'First_Class','6J',5);

Select*from ticket;

--Task 1: Inner Join
create or replace procedure find_ticket(p_passenger_name Passenger.pname%TYPE)
language'plpgsql'
as
$BODY$
declare
    tdname passenger.pname%TYPE;
    tdmodel plane.model%TYPE;
    tddep_city destination.dep_city%TYPE;
    tdarri_city destination.arri_city%TYPE;
    tdticket_type ticket.ttype%TYPE;
    tddep_time schedule.dep_time%TYPE;
    tdarri_time schedule.arri_time%TYPE;
begin
    select p.pname, pl.model, d.dep_city, d.arri_city, t.ttype, s.dep_time, s.arri_time
    into tdname, tdmodel, tddep_city, tdarri_city, tdticket_type, tddep_time, tdarri_time
    from ticket t
    inner join passenger p on t.ptid = p.passid
    inner join plane pl on t.planeTid = pl.planeid
    inner join schedule s on t.stid = s.sid
    inner join destination d on s.desSid = d.desid
    where p.pname = p_passenger_name;
	raise notice 'Passenger: %, Plane: %, From: %, To: %, Class: %, Departure: %, Arrival: %', tdname, tdmodel, tddep_city, tdarri_city, tdticket_type, tddep_time, tdarri_time;
END;
$BODY$;

Call find_ticket('Karina');

--Task 2 : Union
create or replace function check_role()
returns table (name varchar, role person_type)
language 'plpgsql'
as
$body$
begin
	return query
	select pilotname as name, piltype as role 
	from pilot
	union all 
	select pname as name, 'passenger' as role 
	from passenger;
end;
$body$;

select*from check_role();

--Task 3 : Inheritance from ticket
create table pass_privil (
    extra_bag boolean,
	lounge boolean,
	buffet boolean,
	chauffeur boolean,
	private_room boolean
) inherits (ticket);

insert into pass_privil (tid,ptid,planeTid,ttype,seatno,stid,extra_bag,lounge,buffet,chauffeur,private_room)
values
(101,1,2,'Business','20A',2,true,true,true,false,false),
(102,2,1,'Eco','22B',1,false,false,false,false,false),
(103,3,1,'First_Class','2J',3,true,true,true,true,true);
select *from pass_privil where ttype ='First_Class';


--Task 4 : Interval ( Flight duration more than 20 hours )
select 
s.sid,
d.dep_city as from,
d.arri_city as to,
s.dep_time as departure_time,
s.arri_time as arrival_time,
s.arri_time - s.dep_time as flight_duration
from schedule s
inner join destination d on s.desSid = d.desid
where s.arri_time - s.dep_time > interval '20 hours';

--Task 5 : Partition ( Rank by ticket count)
select
p.pname as Name,
t.ttype as Ticket_Type,
count(*) as ticket_count,
rank() over (partition by t.ttype order by count (*) desc) as Rank_by_ticket_count
from only ticket t
inner join passenger p on t.ptid = p.passid where t.ttype = 'First_Class'
group by p.pname, t.ttype;